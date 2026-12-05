/**
 * 纯前端模式的本地数据库。
 *
 * 所有数据保存在浏览器 localStorage 中，结构尽量对齐原后端的表和字段，
 * 这样上层 API 层可以保持原来的响应格式，页面组件无需关心数据来源。
 */

import { createCover, coverFromArticle, isUsableCover } from './cover'
import { springbootArticles } from '../data/springboot-knowledge'
import { knowledgeDetailArticles } from '../data/knowledge-detail'

const DB_KEY = 'blog-frontend-db-v1'
const DB_VERSION = 13

/** 知识点文章的发布时间：11-19 晚 20:00 起逐个递减，保证 8 篇在时间线上连成一块 */
const KB_SOURCES = ['knowledge-base', 'knowledge-detail']
const kbTime = (index) => `2026-11-19 ${String(20 - index).padStart(2, '0')}:00:00`

const clone = (value) => JSON.parse(JSON.stringify(value))
const pad = (n) => String(n).padStart(2, '0')

// 演示文章的封面参数，迁移旧数据时也用它重建封面
const DEMO_COVERS = {
  1: ['Vue3 博客', '#38bdf8', '#a78bfa'],
  2: ['Spring Boot', '#0ea5e9', '#2563eb'],
  3: ['Redis 缓存', '#f43f5e', '#f59e0b'],
  4: ['Obsidian', '#8b5cf6', '#ec4899'],
  5: ['时间管理', '#14b8a6', '#0ea5e9']
}

export function nowString() {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

function demoCover(id) {
  const preset = DEMO_COVERS[id]
  return preset ? createCover(...preset) : ''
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
    { id: 1, name: '技术笔记', description: '前端、后端与工具链的学习笔记', createTime: '2025-02-01 09:00:00' },
    { id: 4, name: '生活随笔', description: '一些不那么技术化的记录', createTime: '2025-02-01 09:15:00' }
  ]

  const tags = [
    { id: 1, name: 'Vue3', createTime: '2025-02-02 09:00:00' },
    { id: 2, name: 'Vite', createTime: '2025-02-02 09:00:00' },
    { id: 3, name: 'JavaScript', createTime: '2025-02-02 09:00:00' },
    { id: 4, name: 'Spring Boot', createTime: '2025-02-02 09:00:00' },
    { id: 5, name: 'Redis', createTime: '2025-02-02 09:00:00' },
    { id: 6, name: '效率', createTime: '2025-02-02 09:00:00' },
    { id: 7, name: '随笔', createTime: '2025-02-02 09:00:00' },
    { id: 8, name: '知识点总结', createTime: '2025-02-02 09:00:00' }
  ]

  const articles = [
    {
      id: 1,
      title: '用 Vue3 搭一个真正好用的博客前台',
      summary: '从路由、状态管理到阅读体验，记录一次博客前台的完整改造过程。',
      coverImage: demoCover(1),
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
      coverImage: demoCover(2),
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
      categoryId: 1,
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
      coverImage: demoCover(3),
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
      categoryId: 1,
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
      coverImage: demoCover(4),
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
      categoryId: 1,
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
      coverImage: demoCover(5),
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

  // 从 Word 文档整理出的 Spring Boot 系列文章，统一归入「技术笔记」
  springbootArticles.forEach((item, index) => {
    const id = 100 + index
    const created = `2026-11-${String(20 + index).padStart(2, '0')} 09:00:00`
    articles.push({
      id,
      title: item.title,
      summary: item.summary,
      coverImage: coverFromArticle({ id, title: item.title }),
      content: item.content,
      categoryId: 1,
      userId: 1,
      status: 1,
      viewCount: 0,
      createTime: created,
      updateTime: created,
      tagIds: item.tagIds,
      source: 'springboot-doc'
    })
  })

  // 知识点分类总结：1 篇总览 + 7 篇分类笔记，按整理顺序排列
  knowledgeDetailArticles.forEach((item, index) => {
    const id = 200 + index
    const created = kbTime(index)
    articles.push({
      id,
      title: item.title,
      summary: item.summary,
      coverImage: coverFromArticle({ id, title: item.cover || item.title }),
      content: item.content,
      categoryId: 1,
      userId: 1,
      status: 1,
      viewCount: 0,
      createTime: created,
      updateTime: created,
      tagIds: item.tagIds,
      kbKey: item.key,
      source: 'knowledge-detail'
    })
  })

  const comments = [
    { id: 1, articleId: 1, userId: 2, content: '目录划分这段很实用，我也准备把 api 层单独收拢一下。', parentId: null, createTime: '2026-11-19 09:12:00' },
    { id: 2, articleId: 1, userId: 1, content: '阅读进度条确实是小成本大收益，感谢反馈！', parentId: 1, createTime: '2026-11-19 09:30:00' },
    { id: 3, articleId: 3, userId: 1, content: '“先确认热点在哪”这句值得贴在工位上。', parentId: null, createTime: '2026-11-07 13:20:00' }
  ]

  return { version: DB_VERSION, users, categories, tags, articles, comments }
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

      if (Number(db.version) < DB_VERSION) {
        // v2：旧 /uploads 路径已失效，旧 SVG 封面也会裁掉标题；重建演示封面，用户上传的图片不受影响
        db.articles.forEach((article) => {
          const demo = demoCover(article.id)
          if (demo && String(article.coverImage || '').startsWith('data:image/svg+xml')) {
            article.coverImage = demo
          } else if (!isUsableCover(article.coverImage)) {
            article.coverImage = demo || coverFromArticle(article)
          }
        })

        // v3：除「时间管理」外，其余文章统一归入「技术笔记」
        let tech = db.categories.find((c) => Number(c.id) === 1) || db.categories.find((c) => c.name === '技术笔记')
        if (!tech) {
          tech = { id: nextId(db.categories), name: '技术笔记', description: '前端、后端与工具链的学习笔记', createTime: nowString() }
          db.categories.push(tech)
        }
        tech.name = '技术笔记'

        const timeArticle = db.articles.find((a) => a.title === '写给自己的时间管理小抄' || Number(a.id) === 5)
        db.articles.forEach((article) => {
          if (article !== timeArticle) article.categoryId = tech.id
        })

        let life = db.categories.find((c) => c.name === '生活随笔')
        if (!life) {
          life = { id: nextId(db.categories), name: '生活随笔', description: '一些不那么技术化的记录', createTime: nowString() }
          db.categories.push(life)
        }
        if (timeArticle) timeArticle.categoryId = life.id

        // 合并后不再使用的内置分类清掉，用户自建分类保留
        db.categories = db.categories.filter((c) => {
          const merged = ['前端开发', 'Java 后端', '效率工具'].includes(c.name)
          return !merged || db.articles.some((a) => Number(a.categoryId) === Number(c.id))
        })

        // v5-v7：Word 文档导入的文章合并为 1 篇，并统一使用「Spring Boot」一个标签
        let springTag = db.tags.find((t) => t.name === 'Spring Boot')
        if (!springTag) {
          springTag = { id: nextId(db.tags), name: 'Spring Boot', createTime: nowString() }
          db.tags.push(springTag)
        }

        const template = springbootArticles[0]
        if (template) {
          const imported = db.articles
            .filter((a) => a.source === 'springboot-doc' || a.source === 'springboot-doc-merged')
            .sort((a, b) => Number(a.id) - Number(b.id))
          // 旧版 8 篇按原顺序拼接，保留用户可能做过的修改；只有 1 篇时直接沿用其内容
          const cn = ['一', '二', '三', '四', '五', '六', '七', '八']
          let parts
          if (imported.length === 0) {
            parts = [template.content]
          } else if (imported.length === 1) {
            parts = [String(imported[0].content || '').replace(/^# .*\n+/, '')]
          } else {
            parts = imported.map((a, i) => `## ${cn[i] || (i + 1)}、${a.title}\n\n${String(a.content || '').replace(/^## (\d+\.)/gm, '### $1')}`)
          }
          const content = parts.join('\n\n')
          const base = imported[0]
          db.articles = db.articles.filter((a) => a.source !== 'springboot-doc' && a.source !== 'springboot-doc-merged')
          const id = base ? Number(base.id) : nextId(db.articles)
          db.articles.push({
            id,
            title: template.title,
            summary: template.summary,
            coverImage: base && isUsableCover(base.coverImage) ? base.coverImage : coverFromArticle({ id, title: template.title }),
            content,
            categoryId: base ? base.categoryId : 1,
            userId: base ? base.userId : 1,
            status: base ? base.status : 1,
            viewCount: base ? base.viewCount : 0,
            createTime: base ? base.createTime : nowString(),
            updateTime: nowString(),
            tagIds: [springTag.id],
            source: 'springboot-doc'
          })
        }

        // 只保留 Spring Boot 一个标签；旧细分标签若无文章使用则清理，用户仍在使用则保留
        const sbSubTags = ['IOC/DI', 'AOP', '事务管理', '自动配置']
        db.tags = db.tags.filter((tag) => {
          if (!sbSubTags.includes(tag.name)) return true
          return db.articles.some((a) => (a.tagIds || []).map(Number).includes(Number(tag.id)))
        })

        // v8：详情页已经显示文章标题，去掉正文开头重复的一级标题
        db.articles.forEach((article) => {
          if (article.source !== 'springboot-doc') return
          const heading = `# ${article.title}`
          if (String(article.content || '').startsWith(heading)) {
            article.content = String(article.content).slice(heading.length).replace(/^\s+/, '')
          }
        })

        // v9/v10：删除正文中所有来源说明，以及和文章标题重复的一级标题
        db.articles.forEach((article) => {
          if (article.source !== 'springboot-doc') return
          const heading = `# ${article.title}`.trim()
          const kept = String(article.content || '')
            .split('\n')
            .filter((line) => {
              const text = line.trim()
              return text !== heading && !text.startsWith('> 来源：《04-SpringBoot核心.docx》')
            })
          article.content = kept.join('\n').replace(/^\s+/, '')
        })

        // v11/v13：知识点详解（7 篇按大类的逐条讲解），统一挂「知识点总结」标签
        let kbTag = db.tags.find((t) => t.name === '知识点总结')
        if (!kbTag) {
          kbTag = { id: nextId(db.tags), name: '知识点总结', createTime: nowString() }
          db.tags.push(kbTag)
        }
        const kbOld = new Map()
        db.articles.forEach((a) => {
          if (KB_SOURCES.includes(a.source) && a.kbKey) kbOld.set(a.kbKey, a)
        })
        const kbKeys = new Set(knowledgeDetailArticles.map((i) => i.key))
        // 已下线的旧篇目清掉，其余保留 id 与阅读数原地更新
        db.articles = db.articles.filter((a) => !KB_SOURCES.includes(a.source) || kbKeys.has(a.kbKey))
        knowledgeDetailArticles.forEach((item, index) => {
          const old = kbOld.get(item.key)
          if (old) {
            old.title = item.title
            old.summary = item.summary
            old.content = item.content
            old.tagIds = [kbTag.id]
            old.coverImage = coverFromArticle({ id: old.id, title: item.cover || item.title })
            old.createTime = kbTime(index)
            old.updateTime = nowString()
            return
          }
          const id = nextId(db.articles)
          db.articles.push({
            id,
            title: item.title,
            summary: item.summary,
            coverImage: coverFromArticle({ id, title: item.cover || item.title }),
            content: item.content,
            categoryId: 1,
            userId: 1,
            status: 1,
            viewCount: 0,
            createTime: kbTime(index),
            updateTime: nowString(),
            tagIds: [kbTag.id],
            kbKey: item.key,
            source: 'knowledge-detail'
          })
        })

        db.version = DB_VERSION
        try {
          localStorage.setItem(DB_KEY, JSON.stringify(db))
        } catch (e) {
          console.warn('[localDb] 迁移本地数据失败', e)
        }
      }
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

