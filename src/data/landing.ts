import type { Locale } from '@/i18n/config';

export interface LinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: string;
}

export interface WorkflowStep {
  index: string;
  title: string;
  description: string;
  icon: string;
}

export interface RagRoute {
  title: string;
  description: string;
  metric: string;
}

export interface ArchitectureColumn {
  title: string;
  items: string[];
}

export interface DomainConcept {
  name: string;
  description: string;
  icon: string;
}

export interface DomainTable {
  name: string;
  fields: string[];
}

export interface RoadmapItem {
  date: string;
  title: string;
  description: string;
}

export interface LandingContent {
  locale: Locale;
  meta: {
    title: string;
    description: string;
  };
  ui: {
    skipToMain: string;
    menu: string;
    primaryNav: string;
    languageSwitcher: string;
  };
  brand: {
    product: string;
    mark: string;
  };
  nav: {
    links: LinkItem[];
    github: LinkItem;
    primary: LinkItem;
  };
  hero: {
    eyebrow: string;
    headline: string;
    accent: string;
    summary: string;
    primary: LinkItem;
    secondary: LinkItem;
  };
  console: {
    ariaLabel: string;
    title: string;
    questionLabel: string;
    question: string;
    contextLabel: string;
    contexts: string[];
    sqlLabel: string;
    sql: string[];
    safetyLabel: string;
    safetyStatus: string;
    resultLabel: string;
    eventsLabel: string;
    traceLabel: string;
    checks: string[];
    table: {
      headers: string[];
      rows: string[][];
    };
    events: string[];
  };
  tech: string[];
  features: FeatureItem[];
  domainModeling: {
    eyebrow: string;
    title: string;
    summary: string;
    points: FeatureItem[];
    concepts: DomainConcept[];
    mappedTables: string[];
    tables: DomainTable[];
    selectedContext: string[];
    glossary: string[][];
    history: string[];
    ui: {
      ariaLabel: string;
      workbenchTitle: string;
      syncButton: string;
      datasource: string;
      syncedAt: string;
      conceptsTitle: string;
      mappedTablesTitle: string;
      selectedContextTitle: string;
      glossaryTitle: string;
      historyTitle: string;
      historyBadge: string;
      diagramAriaLabel: string;
    };
    diagram: {
      semanticLayer: string;
      semanticLayerCaption: string;
      logicalLayer: string;
      logicalLayerCaption: string;
      semanticMapping: string;
      foreignKeyRelation: string;
    };
  };
  architecture: {
    eyebrow: string;
    title: string;
    summary: string;
    cta: LinkItem;
    columns: ArchitectureColumn[];
  };
  workflow: {
    eyebrow: string;
    title: string;
    steps: WorkflowStep[];
  };
  rag: {
    eyebrow: string;
    title: string;
    summary: string;
    cta: LinkItem;
    questionLabel: string;
    question: string;
    routes: RagRoute[];
    nodes: string[];
  };
  governance: {
    eyebrow: string;
    title: string;
    items: FeatureItem[];
  };
  roadmap: {
    eyebrow: string;
    title: string;
    summary: string;
    items: RoadmapItem[];
  };
  finalCta: {
    title: string;
    text: string;
    primary: LinkItem;
    secondary: LinkItem;
  };
}

const tech = ['Next.js', 'NestJS', 'LangGraph', 'PostgreSQL', 'Redis', 'SSE'];
const githubLink: LinkItem = { label: 'GitHub', href: 'https://github.com/LienJack/text2sql', external: true };
const sqlLines = [
  'SELECT',
  '  region,',
  '  COUNT(*) AS order_count,',
  '  SUM(amount) AS sales_amount',
  'FROM orders',
  "WHERE created_at >= date_trunc('month', now() - interval '1 month')",
  'GROUP BY region',
  'ORDER BY sales_amount DESC;'
];
const tableRows = [
  ['East China', '1280', '1,294,567.00'],
  ['South China', '950', '987,654.00'],
  ['North China', '860', '765,432.00']
];
const mappedTables = ['orders', 'customers', 'merchants', 'products', 'inventory', 'payments', 'refunds', 'shipments'];
const domainTables: DomainTable[] = [
  { name: 'Customers', fields: ['id (PK)', 'name', 'email', 'country', 'created_at'] },
  { name: 'Orders', fields: ['id (PK)', 'customer_id (FK)', 'merchant_id (FK)', 'status', 'total_amount'] },
  { name: 'Merchants', fields: ['id (PK)', 'name', 'category_id (FK)', 'created_at'] },
  { name: 'Shipments', fields: ['id (PK)', 'order_id (FK)', 'carrier', 'tracking_no', 'shipped_at'] },
  { name: 'Refunds', fields: ['id (PK)', 'order_id (FK)', 'payment_id (FK)', 'amount', 'created_at'] },
  { name: 'Payments', fields: ['id (PK)', 'order_id (FK)', 'method', 'amount', 'paid_at'] },
  { name: 'Products', fields: ['id (PK)', 'merchant_id (FK)', 'name', 'price', 'category_id (FK)'] },
  { name: 'Inventory', fields: ['id (PK)', 'sku_id (FK)', 'available_qty', 'reserved_qty', 'updated_at'] }
];
const architectureColumns: ArchitectureColumn[] = [
  { title: 'Frontend', items: ['Web App', 'Live Console'] },
  { title: 'API Gateway', items: ['REST', 'SSE'] },
  { title: 'Conversation Runtime', items: ['Clarify', 'Retrieve Knowledge', 'Planning', 'Generate SQL', 'Safety Check', 'Execute SQL', 'Format Answer'] },
  { title: 'Knowledge & Governance', items: ['Workspace', 'Permissions', 'RAG Pipeline', 'Audit Trail', 'Metadata Store'] },
  { title: 'Delivery', items: ['Streaming', 'Query Result', 'Trace / Replay'] }
];

const landingZh: LandingContent = {
  locale: 'zh',
  meta: {
    title: 'Text2SQL | 可追踪的企业 SQL 工作流',
    description: 'Text2SQL 将自然语言问题转成可执行、可审计、可治理的 SQL 工作流，连接多数据源、RAG 增强、LangGraph 编排与安全治理。'
  },
  ui: {
    skipToMain: '跳转到主内容',
    menu: '菜单',
    primaryNav: '主导航',
    languageSwitcher: '语言切换'
  },
  brand: {
    product: 'Text2SQL',
    mark: 'T2'
  },
  nav: {
    links: [
      { label: '产品', href: '#product' },
      { label: '架构', href: '#architecture' },
      { label: 'RAG', href: '#rag' },
      { label: '治理', href: '#governance' },
      { label: '路线图', href: '#roadmap' }
    ],
    github: githubLink,
    primary: { label: '开始使用', href: '#cta' }
  },
  hero: {
    eyebrow: 'Natural Language to SQL, Built for Enterprise',
    headline: '把自然语言问题变成可追踪的',
    accent: 'SQL 工作流',
    summary: 'Text2SQL 将业务问题转化为可执行、可审计、可治理的 SQL。多数据源、RAG 增强、LangGraph 编排、安全治理、流式交付。',
    primary: { label: '查看架构', href: '#architecture' },
    secondary: { label: '体验演示', href: '#product' }
  },
  console: {
    ariaLabel: '实时查询控制台',
    title: '实时查询控制台',
    questionLabel: '自然语言问题',
    question: '上个月每个地区的订单数和销售额是多少？按销售额降序排列',
    contextLabel: 'RAG Context',
    contexts: ['orders 表结构', '地区维度定义', '历史 SQL 片段', '+4 more'],
    sqlLabel: '生成 SQL',
    sql: sqlLines,
    safetyLabel: '安全检查',
    safetyStatus: '通过',
    resultLabel: '结果预览',
    eventsLabel: '流式事件',
    traceLabel: '查看追踪',
    checks: ['Read-only', 'Allowed tables', 'Row-level policy', 'Time range limit'],
    table: {
      headers: ['region', 'order_count', 'sales_amount'],
      rows: [
        ['华东', '1280', '1,294,567.00'],
        ['华南', '950', '987,654.00'],
        ['华北', '860', '765,432.00']
      ]
    },
    events: ['tool-call', 'tool-result', 'agent-message', 'done']
  },
  tech,
  features: [
    { title: '多数据源会话', description: 'SQLite / MySQL / PostgreSQL / CSV / Excel 统一接入，会话与数据源强绑定，避免跨源串扰。', icon: 'database' },
    { title: 'RAG 语义增强', description: '多路召回 + RRF 融合 + Rerank，将业务术语、表结构、历史 SQL、关系绑定注入生成过程。', icon: 'network' },
    { title: 'LangGraph 编排', description: 'clarify -> retrieve -> planning -> generate-sql -> safety-check -> execute -> format-answer。', icon: 'graph' },
    { title: 'Fail-Closed 治理', description: '只读 SQL、表级权限、工作空间隔离、默认拒绝，确保数据安全可控。', icon: 'shield' },
    { title: '流式体验 & 工具调用', description: 'SSE 流式输出，tool-call/tool-result/tool-error 事件，透明可观测。', icon: 'pulse' },
    { title: '可追踪 & 可回放', description: 'runId 绑定全链路，trace steps、delivery evidence、replay，每次生成都可审查。', icon: 'radar' }
  ],
  domainModeling: {
    eyebrow: 'Domain-aware modeling',
    title: '让数据库表真正理解业务领域',
    summary: '不仅识别 schema 和字段，还把业务术语、实体关系、历史 SQL 与数据资产一起组织成可推理的语义上下文，让 Text2SQL 生成更贴近业务的查询。',
    points: [
      { title: '业务术语映射', description: '把“订单 / 用户 / 商家 / GMV”映射到真实表与字段', icon: 'tag' },
      { title: '关系建模增强', description: '主外键之外，补充业务实体之间的语义关联', icon: 'network' },
      { title: '历史查询沉淀', description: '将高质量 SQL 与分析口径回流为领域知识', icon: 'history' },
      { title: '面向生成注入', description: 'selected_context 携带表结构 + 业务语义进入 SQL 推理', icon: 'code' }
    ],
    concepts: [
      { name: '订单', description: '客户下单及交易', icon: 'receipt' },
      { name: '客户', description: '用户与会员信息', icon: 'user' },
      { name: '商品', description: '商品与类目', icon: 'box' },
      { name: '商家', description: '商家与店铺信息', icon: 'store' },
      { name: '退款', description: '退款与退换货', icon: 'refund' },
      { name: '履约', description: '发货与物流', icon: 'truck' },
      { name: 'GMV', description: '成交金额指标', icon: 'chart' },
      { name: '复购率', description: '客户复购分析', icon: 'repeat' }
    ],
    mappedTables,
    tables: domainTables,
    selectedContext: [
      '"domain": "零售业务域"',
      '"concepts": ["订单", "客户", "GMV"]',
      '"tables": ["orders", "customers", "payments", "refunds"]',
      '"relations": true',
      '"business_rules": ["GMV = 订单金额 - 退款金额", "仅统计已支付订单"]'
    ],
    glossary: [
      ['订单', '用户通过商家完成的交易单'],
      ['GMV', '成交总额（已支付金额）'],
      ['复购率', '在周期内产生 2 次下单的客户占比'],
      ['退款', '因退货或售后产生的返还']
    ],
    history: ['近30天 GMV 趋势', '分商家订单转化分析', '客户复购率分析'],
    ui: {
      ariaLabel: '领域建模界面预览',
      workbenchTitle: '零售业务域 · 模型视图',
      syncButton: '同步数据库',
      datasource: 'MySQL Prod',
      syncedAt: '已同步 2 分钟前',
      conceptsTitle: 'Domain Concepts',
      mappedTablesTitle: 'Mapped Tables',
      selectedContextTitle: 'Selected Context',
      glossaryTitle: 'Business Glossary',
      historyTitle: 'History SQL',
      historyBadge: '高频',
      diagramAriaLabel: '业务语义层与逻辑数据层关系图'
    },
    diagram: {
      semanticLayer: '业务语义层',
      semanticLayerCaption: '(Domain Layer)',
      logicalLayer: '逻辑数据层',
      logicalLayerCaption: '(Logical Model)',
      semanticMapping: '业务映射',
      foreignKeyRelation: '外键关系'
    }
  },
  architecture: {
    eyebrow: 'Architecture',
    title: '四域驱动的智能数据分析系统',
    summary: '从用户问题到可执行 SQL 结果，每一步都可追踪、可治理、可解释。',
    cta: { label: '查看完整架构图', href: '#workflow' },
    columns: architectureColumns
  },
  workflow: {
    eyebrow: 'Workflow',
    title: '从问题到答案的标准工作流',
    steps: [
      { index: '01', title: 'Clarify', description: '理解并澄清问题', icon: 'message' },
      { index: '02', title: 'Retrieve Knowledge', description: '检索相关知识与上下文', icon: 'book' },
      { index: '03', title: 'Planning', description: '计划 SQL 生成策略', icon: 'plan' },
      { index: '04', title: 'Generate SQL', description: '生成候选 SQL', icon: 'code' },
      { index: '05', title: 'Safety Check', description: '安全与权限检验', icon: 'shield' },
      { index: '06', title: 'Execute SQL', description: '只读执行查询', icon: 'terminal' },
      { index: '07', title: 'Format Answer', description: '生成可解释答案', icon: 'send' }
    ]
  },
  rag: {
    eyebrow: 'RAG Intelligence',
    title: '三路召回，精准增强生成',
    summary: 'Lexical / Dense / Graph 三路召回，RRF 融合提升召回质量，Rerank 精排，selected_context 精准注入 SQL 生成。',
    cta: { label: '了解 RAG 详情', href: '#governance' },
    questionLabel: '用户问题',
    question: '上个月各地区的订单数和销售额？',
    routes: [
      { title: 'Lexical Search', description: 'BM25', metric: '0.82' },
      { title: 'Dense Search', description: 'Embedding', metric: '0.91' },
      { title: 'Graph Search', description: '关系 & 规则', metric: '0.88' }
    ],
    nodes: ['RRF 融合', 'Rerank 重排', '上下文注入', 'SQL 生成']
  },
  governance: {
    eyebrow: 'Governance',
    title: '安全治理，默认拒绝',
    items: [
      { title: 'Workspace', description: 'Datasource Binding 会话绑定数据源', icon: 'workspace' },
      { title: 'Table-level', description: 'Permissions 表级权限控制', icon: 'table' },
      { title: 'Policy Version', description: '规则版本管理', icon: 'policy' },
      { title: 'Audit Trail', description: '审计事件记录', icon: 'audit' },
      { title: 'Fail-Closed', description: '默认拒绝策略', icon: 'lock' }
    ]
  },
  roadmap: {
    eyebrow: 'Roadmap',
    title: '持续进化，面向未来',
    summary: '我们将持续扩展能力边界，构建更强大的企业级数据助手生态。',
    items: [
      { date: '2024 Q2', title: 'MCP 工具生态', description: '接入 MCP，连接更多内外部工具与自动化流程' },
      { date: '2024 Q3', title: '网页内嵌 Bot', description: '可嵌入官网、后台、BI 页面的数据问答机器人' },
      { date: '2024 Q4', title: '更多数据连接器', description: '企业数仓、对象存储、内部 API 等连接器' },
      { date: '2025 Q1', title: 'ChatBI Artifacts', description: '自动生成表格、图表、SQL preview、诊断面板' },
      { date: '2025 Q2', title: 'Eval & Rollout Gates', description: '上线前自动评测 SQL 准确率、安全性与回滚风险' }
    ]
  },
  finalCta: {
    title: '从 demo 到可治理的数据助手',
    text: '面向开发者与团队的数据分析场景，安全、可控、可扩展。',
    primary: { label: '体验演示', href: '#product' },
    secondary: { label: '阅读文档', href: '#architecture' }
  }
};

const landingEn: LandingContent = {
  locale: 'en',
  meta: {
    title: 'Text2SQL | Traceable Enterprise SQL Workflows',
    description: 'Text2SQL turns natural language questions into executable, auditable, and governable SQL workflows with multi-source access, RAG, LangGraph orchestration, and safety controls.'
  },
  ui: {
    skipToMain: 'Skip to main content',
    menu: 'Menu',
    primaryNav: 'Primary navigation',
    languageSwitcher: 'Language switcher'
  },
  brand: landingZh.brand,
  nav: {
    links: [
      { label: 'Product', href: '#product' },
      { label: 'Architecture', href: '#architecture' },
      { label: 'RAG', href: '#rag' },
      { label: 'Governance', href: '#governance' },
      { label: 'Roadmap', href: '#roadmap' }
    ],
    github: githubLink,
    primary: { label: 'Get Started', href: '#cta' }
  },
  hero: {
    eyebrow: 'Natural Language to SQL, Built for Enterprise',
    headline: 'Turn business questions into traceable',
    accent: 'SQL workflows',
    summary: 'Text2SQL transforms business questions into executable, auditable, and governable SQL with multi-source access, RAG context, LangGraph orchestration, safety controls, and streaming delivery.',
    primary: { label: 'View Architecture', href: '#architecture' },
    secondary: { label: 'Try Demo', href: '#product' }
  },
  console: {
    ariaLabel: 'Live query console',
    title: 'Live Query Console',
    questionLabel: 'Natural language question',
    question: 'How many orders and how much revenue did each region generate last month? Sort by revenue descending.',
    contextLabel: 'RAG Context',
    contexts: ['orders schema', 'region dimension', 'historical SQL snippet', '+4 more'],
    sqlLabel: 'Generated SQL',
    sql: sqlLines,
    safetyLabel: 'Safety Check',
    safetyStatus: 'Passed',
    resultLabel: 'Result Preview',
    eventsLabel: 'Streaming events',
    traceLabel: 'View trace',
    checks: ['Read-only', 'Allowed tables', 'Row-level policy', 'Time range limit'],
    table: {
      headers: ['region', 'order_count', 'sales_amount'],
      rows: tableRows
    },
    events: ['tool-call', 'tool-result', 'agent-message', 'done']
  },
  tech,
  features: [
    { title: 'Multi-source Sessions', description: 'Unify SQLite, MySQL, PostgreSQL, CSV, and Excel while binding every session to the right data source.', icon: 'database' },
    { title: 'RAG Semantic Context', description: 'Hybrid retrieval, RRF fusion, and reranking inject business terms, schemas, historical SQL, and relations into generation.', icon: 'network' },
    { title: 'LangGraph Orchestration', description: 'clarify -> retrieve -> planning -> generate-sql -> safety-check -> execute -> format-answer.', icon: 'graph' },
    { title: 'Fail-Closed Governance', description: 'Read-only SQL, table permissions, workspace isolation, and deny-by-default controls keep data access safe.', icon: 'shield' },
    { title: 'Streaming UX & Tool Calls', description: 'SSE streams tool-call, tool-result, tool-error, and answer events with observable progress.', icon: 'pulse' },
    { title: 'Traceable & Replayable', description: 'runId binds trace steps, delivery evidence, and replay so every generation can be reviewed.', icon: 'radar' }
  ],
  domainModeling: {
    eyebrow: 'Domain-aware modeling',
    title: 'Help database tables understand the business domain',
    summary: 'Beyond schemas and fields, Text2SQL organizes business terms, entity relations, historical SQL, and data assets into reasoning-ready semantic context.',
    points: [
      { title: 'Business Term Mapping', description: 'Map orders, users, merchants, and GMV to real tables and fields.', icon: 'tag' },
      { title: 'Relationship Modeling', description: 'Add semantic entity links on top of primary and foreign keys.', icon: 'network' },
      { title: 'Query Memory', description: 'Feed high-quality SQL and metric definitions back into domain knowledge.', icon: 'history' },
      { title: 'Generation Injection', description: 'selected_context carries schemas and business meaning into SQL reasoning.', icon: 'code' }
    ],
    concepts: [
      { name: 'Orders', description: 'Customer purchases and transactions', icon: 'receipt' },
      { name: 'Customers', description: 'Users and membership records', icon: 'user' },
      { name: 'Products', description: 'Items and categories', icon: 'box' },
      { name: 'Merchants', description: 'Stores and sellers', icon: 'store' },
      { name: 'Refunds', description: 'Refunds and returns', icon: 'refund' },
      { name: 'Fulfillment', description: 'Shipping and logistics', icon: 'truck' },
      { name: 'GMV', description: 'Gross merchandise value', icon: 'chart' },
      { name: 'Repurchase', description: 'Repeat customer analysis', icon: 'repeat' }
    ],
    mappedTables,
    tables: domainTables,
    selectedContext: [
      '"domain": "Retail domain"',
      '"concepts": ["Orders", "Customers", "GMV"]',
      '"tables": ["orders", "customers", "payments", "refunds"]',
      '"relations": true',
      '"business_rules": ["GMV = order amount - refund amount", "Only paid orders are counted"]'
    ],
    glossary: [
      ['Orders', 'Transactions completed by customers through merchants'],
      ['GMV', 'Total paid transaction value'],
      ['Repurchase', 'Share of customers with at least two orders in a period'],
      ['Refunds', 'Returned value from after-sales workflows']
    ],
    history: ['GMV trend for the last 30 days', 'Order conversion by merchant', 'Customer repurchase analysis'],
    ui: {
      ariaLabel: 'Domain modeling interface preview',
      workbenchTitle: 'Retail Domain · Model View',
      syncButton: 'Sync database',
      datasource: 'MySQL Prod',
      syncedAt: 'Synced 2 minutes ago',
      conceptsTitle: 'Domain Concepts',
      mappedTablesTitle: 'Mapped Tables',
      selectedContextTitle: 'Selected Context',
      glossaryTitle: 'Business Glossary',
      historyTitle: 'History SQL',
      historyBadge: 'Frequent',
      diagramAriaLabel: 'Business semantic layer and logical data layer diagram'
    },
    diagram: {
      semanticLayer: 'Business Semantic Layer',
      semanticLayerCaption: '(Domain Layer)',
      logicalLayer: 'Logical Data Layer',
      logicalLayerCaption: '(Logical Model)',
      semanticMapping: 'Semantic mapping',
      foreignKeyRelation: 'Foreign keys'
    }
  },
  architecture: {
    eyebrow: 'Architecture',
    title: 'An intelligent data analysis system driven by four domains',
    summary: 'Every step from user question to executable SQL result is traceable, governed, and explainable.',
    cta: { label: 'View full architecture', href: '#workflow' },
    columns: architectureColumns
  },
  workflow: {
    eyebrow: 'Workflow',
    title: 'A standard path from question to answer',
    steps: [
      { index: '01', title: 'Clarify', description: 'Understand and clarify intent', icon: 'message' },
      { index: '02', title: 'Retrieve Knowledge', description: 'Fetch relevant knowledge and context', icon: 'book' },
      { index: '03', title: 'Planning', description: 'Plan the SQL generation strategy', icon: 'plan' },
      { index: '04', title: 'Generate SQL', description: 'Produce candidate SQL', icon: 'code' },
      { index: '05', title: 'Safety Check', description: 'Validate safety and permissions', icon: 'shield' },
      { index: '06', title: 'Execute SQL', description: 'Run read-only queries', icon: 'terminal' },
      { index: '07', title: 'Format Answer', description: 'Return an explainable answer', icon: 'send' }
    ]
  },
  rag: {
    eyebrow: 'RAG Intelligence',
    title: 'Three retrieval routes for sharper generation',
    summary: 'Lexical, dense, and graph retrieval combine through RRF fusion and reranking, then inject precise selected_context into SQL generation.',
    cta: { label: 'Explore RAG details', href: '#governance' },
    questionLabel: 'User Question',
    question: 'Orders and revenue by region last month?',
    routes: [
      { title: 'Lexical Search', description: 'BM25', metric: '0.82' },
      { title: 'Dense Search', description: 'Embedding', metric: '0.91' },
      { title: 'Graph Search', description: 'Relations & rules', metric: '0.88' }
    ],
    nodes: ['RRF Fusion', 'Rerank', 'Context Injection', 'SQL Generation']
  },
  governance: {
    eyebrow: 'Governance',
    title: 'Safety governance that denies by default',
    items: [
      { title: 'Workspace', description: 'Datasource binding keeps sessions isolated.', icon: 'workspace' },
      { title: 'Table-level', description: 'Permissions control which tables can be queried.', icon: 'table' },
      { title: 'Policy Version', description: 'Rules are versioned for rollout and review.', icon: 'policy' },
      { title: 'Audit Trail', description: 'Audit events record the full query path.', icon: 'audit' },
      { title: 'Fail-Closed', description: 'Unknown or risky requests are denied by default.', icon: 'lock' }
    ]
  },
  roadmap: {
    eyebrow: 'Roadmap',
    title: 'Continuous evolution for enterprise data assistants',
    summary: 'We will keep expanding the capability boundary for safer, more extensible data analysis.',
    items: [
      { date: '2024 Q2', title: 'MCP Tool Ecosystem', description: 'Connect MCP tools for more internal and external automation.' },
      { date: '2024 Q3', title: 'Embedded Web Bot', description: 'Embed data Q&A into websites, admin panels, and BI pages.' },
      { date: '2024 Q4', title: 'More Data Connectors', description: 'Add warehouses, object storage, and internal APIs.' },
      { date: '2025 Q1', title: 'ChatBI Artifacts', description: 'Generate tables, charts, SQL previews, and diagnostic panels.' },
      { date: '2025 Q2', title: 'Eval & Rollout Gates', description: 'Evaluate SQL accuracy, safety, and rollback risk before release.' }
    ]
  },
  finalCta: {
    title: 'From demo to governable data assistant',
    text: 'Built for developer and team analytics workflows: safe, controllable, and extensible.',
    primary: { label: 'Try Demo', href: '#product' },
    secondary: { label: 'Read Docs', href: '#architecture' }
  }
};

const landingJa: LandingContent = {
  locale: 'ja',
  meta: {
    title: 'Text2SQL | 追跡可能なエンタープライズ SQL ワークフロー',
    description: 'Text2SQL は自然言語の質問を、実行可能で監査しやすく、ガバナンス可能な SQL ワークフローへ変換します。'
  },
  ui: {
    skipToMain: 'メインコンテンツへ移動',
    menu: 'メニュー',
    primaryNav: 'メインナビゲーション',
    languageSwitcher: '言語切り替え'
  },
  brand: landingZh.brand,
  nav: {
    links: [
      { label: 'プロダクト', href: '#product' },
      { label: 'アーキテクチャ', href: '#architecture' },
      { label: 'RAG', href: '#rag' },
      { label: 'ガバナンス', href: '#governance' },
      { label: 'ロードマップ', href: '#roadmap' }
    ],
    github: githubLink,
    primary: { label: '始める', href: '#cta' }
  },
  hero: {
    eyebrow: 'Natural Language to SQL, Built for Enterprise',
    headline: 'ビジネス上の質問を追跡可能な',
    accent: 'SQL ワークフローへ',
    summary: 'Text2SQL は業務質問を、実行可能・監査可能・ガバナンス可能な SQL に変換します。複数データソース、RAG、LangGraph、安全制御、ストリーミング配信に対応します。',
    primary: { label: 'アーキテクチャを見る', href: '#architecture' },
    secondary: { label: 'デモを試す', href: '#product' }
  },
  console: {
    ariaLabel: 'ライブクエリコンソール',
    title: 'ライブクエリコンソール',
    questionLabel: '自然言語の質問',
    question: '先月、地域ごとの注文数と売上はいくらでしたか？売上の降順で並べてください。',
    contextLabel: 'RAG Context',
    contexts: ['orders スキーマ', '地域ディメンション', '過去の SQL スニペット', '+4 more'],
    sqlLabel: '生成された SQL',
    sql: sqlLines,
    safetyLabel: '安全チェック',
    safetyStatus: '通過',
    resultLabel: '結果プレビュー',
    eventsLabel: 'ストリーミングイベント',
    traceLabel: 'トレースを見る',
    checks: ['Read-only', 'Allowed tables', 'Row-level policy', 'Time range limit'],
    table: {
      headers: ['region', 'order_count', 'sales_amount'],
      rows: [
        ['華東', '1280', '1,294,567.00'],
        ['華南', '950', '987,654.00'],
        ['華北', '860', '765,432.00']
      ]
    },
    events: ['tool-call', 'tool-result', 'agent-message', 'done']
  },
  tech,
  features: [
    { title: '複数データソースのセッション', description: 'SQLite / MySQL / PostgreSQL / CSV / Excel を統一的に扱い、セッションを正しいデータソースへ強く紐づけます。', icon: 'database' },
    { title: 'RAG による意味補強', description: 'ハイブリッド検索、RRF、リランキングで、業務用語・スキーマ・過去 SQL・関係性を生成へ注入します。', icon: 'network' },
    { title: 'LangGraph オーケストレーション', description: 'clarify -> retrieve -> planning -> generate-sql -> safety-check -> execute -> format-answer。', icon: 'graph' },
    { title: 'Fail-Closed ガバナンス', description: '読み取り専用 SQL、テーブル権限、ワークスペース分離、デフォルト拒否で安全性を保ちます。', icon: 'shield' },
    { title: 'ストリーミング UX とツール呼び出し', description: 'SSE で tool-call / tool-result / tool-error を可観測な形で配信します。', icon: 'pulse' },
    { title: '追跡と再生', description: 'runId で trace steps、delivery evidence、replay を結び、すべての生成をレビューできます。', icon: 'radar' }
  ],
  domainModeling: {
    eyebrow: 'Domain-aware modeling',
    title: 'データベース表に業務ドメインを理解させる',
    summary: 'スキーマやフィールドだけでなく、業務用語、エンティティ関係、過去 SQL、データ資産を推論可能な意味コンテキストとして整理します。',
    points: [
      { title: '業務用語マッピング', description: '注文、ユーザー、加盟店、GMV を実際の表とフィールドへ対応付けます。', icon: 'tag' },
      { title: '関係モデリングの強化', description: '主キー・外部キーに加えて、業務エンティティ間の意味的な関係を補います。', icon: 'network' },
      { title: '過去クエリの蓄積', description: '高品質な SQL と分析定義をドメイン知識へ還元します。', icon: 'history' },
      { title: '生成への注入', description: 'selected_context が表構造と業務意味を SQL 推論へ渡します。', icon: 'code' }
    ],
    concepts: [
      { name: '注文', description: '顧客の購入と取引', icon: 'receipt' },
      { name: '顧客', description: 'ユーザーと会員情報', icon: 'user' },
      { name: '商品', description: '商品とカテゴリ', icon: 'box' },
      { name: '加盟店', description: '店舗と販売者情報', icon: 'store' },
      { name: '返金', description: '返金と返品', icon: 'refund' },
      { name: 'フルフィルメント', description: '出荷と物流', icon: 'truck' },
      { name: 'GMV', description: '流通取引総額', icon: 'chart' },
      { name: '再購入率', description: '顧客のリピート分析', icon: 'repeat' }
    ],
    mappedTables,
    tables: domainTables,
    selectedContext: [
      '"domain": "小売ドメイン"',
      '"concepts": ["注文", "顧客", "GMV"]',
      '"tables": ["orders", "customers", "payments", "refunds"]',
      '"relations": true',
      '"business_rules": ["GMV = 注文金額 - 返金額", "支払い済み注文のみ集計"]'
    ],
    glossary: [
      ['注文', '顧客が加盟店を通じて完了した取引'],
      ['GMV', '支払い済み取引の総額'],
      ['再購入率', '期間内に 2 回以上注文した顧客の割合'],
      ['返金', '返品やアフターサービスによる返金']
    ],
    history: ['直近30日の GMV 推移', '加盟店別の注文転換分析', '顧客の再購入率分析'],
    ui: {
      ariaLabel: 'ドメインモデリング画面プレビュー',
      workbenchTitle: '小売ドメイン · モデルビュー',
      syncButton: 'データベース同期',
      datasource: 'MySQL Prod',
      syncedAt: '2 分前に同期済み',
      conceptsTitle: 'Domain Concepts',
      mappedTablesTitle: 'Mapped Tables',
      selectedContextTitle: 'Selected Context',
      glossaryTitle: 'Business Glossary',
      historyTitle: 'History SQL',
      historyBadge: '高頻度',
      diagramAriaLabel: '業務意味レイヤーと論理データレイヤーの関係図'
    },
    diagram: {
      semanticLayer: '業務意味レイヤー',
      semanticLayerCaption: '(Domain Layer)',
      logicalLayer: '論理データレイヤー',
      logicalLayerCaption: '(Logical Model)',
      semanticMapping: '業務マッピング',
      foreignKeyRelation: '外部キー関係'
    }
  },
  architecture: {
    eyebrow: 'Architecture',
    title: '4 つのドメインで駆動するインテリジェント分析基盤',
    summary: 'ユーザーの質問から実行可能な SQL 結果まで、すべてのステップを追跡・管理・説明できます。',
    cta: { label: '全体アーキテクチャを見る', href: '#workflow' },
    columns: architectureColumns
  },
  workflow: {
    eyebrow: 'Workflow',
    title: '質問から回答までの標準ワークフロー',
    steps: [
      { index: '01', title: 'Clarify', description: '意図を理解し、必要に応じて確認します', icon: 'message' },
      { index: '02', title: 'Retrieve Knowledge', description: '関連する知識とコンテキストを取得します', icon: 'book' },
      { index: '03', title: 'Planning', description: 'SQL 生成戦略を計画します', icon: 'plan' },
      { index: '04', title: 'Generate SQL', description: '候補 SQL を生成します', icon: 'code' },
      { index: '05', title: 'Safety Check', description: '安全性と権限を検証します', icon: 'shield' },
      { index: '06', title: 'Execute SQL', description: '読み取り専用でクエリを実行します', icon: 'terminal' },
      { index: '07', title: 'Format Answer', description: '説明可能な回答を整形します', icon: 'send' }
    ]
  },
  rag: {
    eyebrow: 'RAG Intelligence',
    title: '3 つの検索経路で生成精度を高める',
    summary: 'Lexical / Dense / Graph 検索を RRF とリランキングで統合し、選択されたコンテキストを SQL 生成へ正確に注入します。',
    cta: { label: 'RAG の詳細を見る', href: '#governance' },
    questionLabel: 'ユーザー質問',
    question: '先月の地域別注文数と売上は？',
    routes: [
      { title: 'Lexical Search', description: 'BM25', metric: '0.82' },
      { title: 'Dense Search', description: 'Embedding', metric: '0.91' },
      { title: 'Graph Search', description: '関係 & ルール', metric: '0.88' }
    ],
    nodes: ['RRF 統合', 'リランキング', 'コンテキスト注入', 'SQL 生成']
  },
  governance: {
    eyebrow: 'Governance',
    title: 'デフォルト拒否の安全ガバナンス',
    items: [
      { title: 'Workspace', description: 'Datasource Binding でセッションを分離します。', icon: 'workspace' },
      { title: 'Table-level', description: 'テーブル単位の権限でアクセス範囲を制御します。', icon: 'table' },
      { title: 'Policy Version', description: 'ルールをバージョン管理し、レビューと展開を容易にします。', icon: 'policy' },
      { title: 'Audit Trail', description: '監査イベントでクエリ経路を記録します。', icon: 'audit' },
      { title: 'Fail-Closed', description: '不明または危険なリクエストはデフォルトで拒否します。', icon: 'lock' }
    ]
  },
  roadmap: {
    eyebrow: 'Roadmap',
    title: 'エンタープライズデータアシスタントへ継続進化',
    summary: 'より安全で拡張しやすいデータ分析体験へ、継続的に機能境界を広げていきます。',
    items: [
      { date: '2024 Q2', title: 'MCP ツールエコシステム', description: 'MCP を接続し、内外部ツールと自動化を広げます。' },
      { date: '2024 Q3', title: 'Web 埋め込み Bot', description: 'Web サイト、管理画面、BI ページへデータ Q&A を埋め込みます。' },
      { date: '2024 Q4', title: 'データコネクタ拡充', description: 'DWH、オブジェクトストレージ、内部 API へ対応します。' },
      { date: '2025 Q1', title: 'ChatBI Artifacts', description: '表、グラフ、SQL preview、診断パネルを自動生成します。' },
      { date: '2025 Q2', title: 'Eval & Rollout Gates', description: 'SQL 精度、安全性、ロールバックリスクをリリース前に評価します。' }
    ]
  },
  finalCta: {
    title: 'デモからガバナンス可能なデータアシスタントへ',
    text: '開発者とチームの分析ワークフローに向けて、安全で制御しやすく、拡張可能に。',
    primary: { label: 'デモを試す', href: '#product' },
    secondary: { label: 'ドキュメントを読む', href: '#architecture' }
  }
};

export const landingByLocale: Record<Locale, LandingContent> = {
  zh: landingZh,
  en: landingEn,
  ja: landingJa
};

export const landing = landingZh;
