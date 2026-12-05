/**
 * 纯前端模式的本地数据库。
 *
 * 所有数据保存在浏览器 localStorage 中，结构尽量对齐原后端的表和字段，
 * 这样上层 API 层可以保持原来的响应格式，页面组件无需关心数据来源。
 */

const DB_KEY = 'blog-frontend-db-v1'

const clone = (value) => JSON.parse(JSON.stringify(value))
const pad = (n) => String(n).padStart(2, '0')

export function nowString() {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

// 生成一张内联 SVG 封面，避免依赖外部图片或后端 /uploads 接口
function svgCover(label, from, to) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="1200" height="600" fill="url(#g)"/><circle cx="1020" cy="120" r="180" fill="rgba(255,255,255,0.08)"/><circle cx="180" cy="520" r="240" fill="rgba(255,255,255,0.06)"/><text x="72" y="330" font-size="92" font-family="sans-serif" font-weight="bold" fill="rgba(255,255,255,0.92)">${label}</text><text x="76" y="400" font-size="30" font-family="sans-serif" fill="rgba(255,255,255,0.65)">BLOG · NOTES</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

function createSeed() {
  const users = [
    {
      id: 1,
      username: 'admin',
      nickname: '博主',
      email: 'admin@example.com',
      avatar: '',
      role: 'ADMIN',
      createTime: '2025-01-01 08:00:00'
    },
    {
      id: 2,
      username: 'ruogu',
      nickname: '若谷',
      email: 'ruogu@example.com',
      avatar: '',
      role: 'USER',
      createTime: '2025-03-12 10:20:00'
    }
  ]

  const categories = [
    { id: 1, name: '前端开发', description: 'Vue、工程化与浏览器里的那些事', createTime: '2025-02-01 09:00:00' },
    { id: 2, name: 'Java 后端', description: 'Spring Boot、数据库与分布式学习笔记', createTime: '2025-02-01 09:05:00' },
    { id: 3, name: '效率工具', description: '让日常工作流更顺手的工具与插件', createTime: '2025-02-01 09:10:00' },
    { id: 4, name: '生活随笔', description: '一些不那么技术化的记录', createTime: '2025-02-01 09:15:00' }
  ]

  const tags = [
    { id: 1, name: 'Vue3', createTime: '2025-02-02 09:00:00' },
    { id: 2, name: 'Vite', createTime: '2025-02-02 09:00:00' },
    { id: 3, name: 'JavaScript', createTime: '2025-02-02 09:00:00' },
    { id: 4, name: 'Spring Boot', createTime: '2025-02-02 09:00:00' },
    { id: 5, name: 'Redis', createTime: '2025-02-02 09:00:00' },
    { id: 6, name: '效率', createTime: '2025-02-02 09:00:00' },
    { id: 7, name: '随笔', createTime: '2025-02-02 09:00:00' }
  ]

  const articles = [
    {
      id: 1,
      title: '用 Vue3 搭一个真正好用的博客前台',
      summary: '从路由、状态管理到阅读体验，记录一次博客前台的完整改造过程。',
      coverImage: svgCover('Vue3 博客', '#409eff', '#a855f7'),
      content: [
        '## 为什么要重写前台',
        '',
        '旧页面的交互比较零散：搜索、分页、评论各自维护状态，改一处容易牵一发动全身。这次把前台收拢成 **Vue3 + Pinia + Element Plus** 的一套结构。',
        '',
        '### 目录划分',
        '',
        '- `api/`：只负责请求，页面不直接碰请求库',
        '- `store/`：跨页面共享的分类与标签',
        '- `views/`：页面级组件，布局交给 `layouts/`',
        '',
        '### 一个小的体验优化',
        '',
        '文章卡片加了阅读进度条和返回顶部，代码不多，但读长文时舒服很多。',
        '',
        '```js',
        'const progress = computed(() => {',
        '  const total = document.documentElement.scrollHeight - window.innerHeight',
        '  return total > 0 ? Math.min((window.scrollY / total) * 100, 100) : 0',
        '})',
        '```',
        '',
        '> 细节决定一个博客是不是“自己愿意天天打开”的样子。'
      ].join('\n'),
      categoryId: 1,
      userId: 1,
      status: 1,
      viewCount: 128,
      createTime: '2026-11-18 10:30:00',
      updateTime: '2026-11-19 15:20:00',
      tagIds: [1, 2, 3]
    },
    {
      id: 2,
      title: 'Spring Boot 3 里我最常用的几个工程实践',
      summary: '统一响应、参数校验、AOP 日志，这些小约定能省掉大量重复代码。',
      coverImage: svgCover('Spring Boot', '#0ea5e9', '#2563eb'),
      content: [
        '## 约定比技巧更重要',
        '',
        '项目一大，最怕的是每个人写法都不一样。我的做法是把下面几件事做成团队约定：',
        '',
        '1. 所有接口统一返回 `code / message / data`',
        '2. DTO 负责入参校验，Entity 不直接暴露给前端',
        '3. 操作日志用注解 + AOP，别散落在业务代码里',
        '',
        '### 统一响应结构',
        '',
        '```java',
        'public class Result {',
        '    private Integer code;',
        '    private String message;',
        '    private Object data;',
        '}',
        '```',
        '',
        '简单，但前后端联调效率提升非常明显。'
      ].join('\n'),
      categoryId: 2,
      userId: 1,
      status: 1,
      viewCount: 86,
      createTime: '2026-11-12 14:10:00',
      updateTime: '2026-11-12 14:10:00',
      tagIds: [4]
    },
    {
      id: 3,
      title: 'Redis 缓存设计的几个坑，我踩过一遍',
      summary: '缓存穿透、击穿、雪崩，以及一个最容易忽略的过期时间问题。',
      coverImage: svgCover('Redis 缓存', '#f43f5e', '#f59e0b'),
      content: [
        '## 三个老问题',
        '',
        '**穿透**：查询一个根本不存在的数据，请求每次都打到数据库。',
        '',
        '**击穿**：热点 key 突然过期，瞬间大量请求同时回源。',
        '',
        '**雪崩**：大批 key 在同一时刻过期，数据库压力陡增。',
        '',
        '### 我的处理顺序',
        '',
        '- 先加空值缓存和布隆过滤器',
        '- 热点数据加锁重建，或者逻辑过期',
        '- 过期时间加随机抖动，避免扎堆',
        '',
        '> 缓存不是银弹。先确认热点在哪，再决定要不要加缓存。'
      ].join('\n'),
      categoryId: 2,
      userId: 2,
      status: 1,
      viewCount: 203,
      createTime: '2026-11-05 09:45:00',
      updateTime: '2026-11-06 11:00:00',
      tagIds: [5]
    },
    {
      id: 4,
      title: '把 Obsidian 变成第二大脑：我的插件组合',
      summary: 'Templater、Dataview、QuickAdd 和 Git 插件，是如何配合工作的。',
      coverImage: svgCover('Obsidian', '#8b5cf6', '#ec4899'),
      content: [
        '## 笔记库的结构',
        '',
        '我把 vault 分成 `inbox / notes / projects / archive` 四个目录，所有新内容先落在 inbox。',
        '',
        '### 四个主力插件',
        '',
        '| 插件 | 作用 |',
        '| --- | --- |',
        '| Templater | 新建笔记时自动填元数据 |',
        '| Dataview | 按标签生成动态索引 |',
        '| QuickAdd | 一键记录灵感 |',
        '| Obsidian Git | 定时提交，留个历史 |',
        '',
        '工具够用就好，别把整理工具本身变成新的负担。'
      ].join('\n'),
      categoryId: 3,
      userId: 2,
      status: 1,
      viewCount: 67,
      createTime: '2026-10-28 20:15:00',
      updateTime: '2026-10-28 20:15:00',
      tagIds: [6]
    },
    {
      id: 5,
      title: '写给自己的时间管理小抄',
      summary: '不追求把每一天塞满，只希望重要的事能稳定推进。',
      coverImage: svgCover('时间管理', '#14b8a6', '#0ea5e9'),
      content: [
        '## 三条够用的原则',
        '',
        '1. 每天只挑一件“最重要的事”',
        '2. 把大任务拆成 25 分钟能开始的小动作',
        '3. 晚上花五分钟写明天第一步做什么',
        '',
        '剩下的，交给节奏而不是意志力。'
      ].join('\n'),
      categoryId: 4,
      userId: 1,
      status: 1,
      viewCount: 42,
      createTime: '2026-10-16 21:05:00',
      updateTime: '2026-10-16 21:05:00',
      tagIds: [7]
    },
    {
      id: 6,
      title: 'Draft：一篇还没想好的文章',
      summary: '这是草稿，只会出现在管理后台。',
      coverImage: '',
      content: '先记个标题，内容以后再补。',
      categoryId: 1,
      userId: 1,
      status: 0,
      viewCount: 0,
      createTime: '2026-11-25 16:40:00',
      updateTime: '2026-11-25 16:40:00',
      tagIds: [3]
    }
  ]

  const comments = [
    { id: 1, articleId: 1, userId: 2, content: '目录划分这段很实用，我也准备把 api 层单独收拢一下。', parentId: null, createTime: '2026-11-19 09:12:00' },
    { id: 2, articleId: 1, userId: 1, content: '阅读进度条确实是小成本大收益，感谢反馈！', parentId: 1, createTime: '2026-11-19 09:30:00' },
    { id: 3, articleId: 3, userId: 1, content: '“先确认热点在哪”这句值得贴在工位上。', parentId: null, createTime: '2026-11-07 13:20:00' }
  ]

  return { version: 1, users, categories, tags, articles, comments }
}

export function readDb() {
  try {
    const raw = localStorage.getItem(DB_KEY)
    if (raw) {
      const db = JSON.parse(raw)
      // 兼容旧版本数据：缺哪个集合就补哪个
      ;['users', 'categories', 'tags', 'articles', 'comments'].forEach((key) => {
        if (!Array.isArray(db[key])) db[key] = []
      })
      return db
    }
  } catch (e) {
    console.warn('[localDb] 读取本地数据失败，将重建演示数据', e)
  }
  const seed = createSeed()
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(seed))
  } catch (e) {
    console.warn('[localDb] 初始化演示数据失败', e)
  }
  return seed
}

export function writeDb(db) {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db))
    return true
  } catch (e) {
    console.warn('[localDb] 保存失败，可能是本地存储空间不足', e)
    return false
  }
}

export function resetDb() {
  localStorage.removeItem(DB_KEY)
  return readDb()
}

export function nextId(list) {
  return list.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1
}

/** 给文章补上列表和详情需要的关联字段，与原后端返回结构保持一致 */
export function decorateArticle(article, db, { withContent = true } = {}) {
  const user = db.users.find((u) => u.id === article.userId)
  const category = db.categories.find((c) => c.id === article.categoryId)
  return {
    ...clone(article),
    content: withContent ? article.content : null,
    categoryName: category ? category.name : '',
    nickname: user ? user.nickname : '',
    username: user ? user.username : '',
    tags: (article.tagIds || [])
      .map((id) => db.tags.find((t) => t.id === Number(id)))
      .filter(Boolean)
      .map(clone),
    commentCount: db.comments.filter((c) => c.articleId === article.id).length
  }
}

export function withCount(db, kind) {
  const list = kind === 'categories' ? db.categories : db.tags
  return clone(list).map((item) => ({
    ...item,
    articleCount: db.articles.filter((article) => {
      if (article.status !== 1) return false
      return kind === 'categories'
        ? article.categoryId === item.id
        : (article.tagIds || []).map(Number).includes(item.id)
    }).length
  }))
}

