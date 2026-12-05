/**
 * 纯前端请求模拟器。
 *
 * 页面仍然按原来的方式调用 api/*.js，得到的响应也是
 * { data: { code, message, data } }，但所有“接口”都在浏览器本地完成，
 * 不再依赖 axios、Spring Boot 或任何网络服务。
 *
 * 这是一个只读的展示型博客：只保留文章浏览、分类标签与评论，
 * 没有登录、后台管理与文章编辑相关的接口。
 */

import {
  readDb,
  writeDb,
  nextId,
  nowString,
  decorateArticle,
  withCount
} from './localDb'

const ok = (data = null, message = 'success') => ({ data: { code: 200, message, data } })
const fail = (message, code = 500) => ({ data: { code, message, data: null } })
const wait = () => new Promise((resolve) => setTimeout(resolve, 60))
const num = (value) => Number(value)
const clone = (value) => JSON.parse(JSON.stringify(value))

function pageOf(items, params = {}) {
  const page = Math.max(1, num(params.page) || 1)
  const size = Math.max(1, num(params.size) || 10)
  const start = (page - 1) * size
  return { rows: items.slice(start, start + size), total: items.length, page, size }
}

function sortedArticles(articles) {
  return [...articles].sort((a, b) => String(b.createTime).localeCompare(String(a.createTime)))
}

function handleGet(url, params, db) {
  // 文章列表（只看已发布）
  if (url === '/api/articles') {
    const keyword = (params.keyword || '').trim().toLowerCase()
    let list = db.articles.filter((a) => a.status === 1)
    if (params.categoryId) list = list.filter((a) => num(a.categoryId) === num(params.categoryId))
    if (params.tagId) list = list.filter((a) => (a.tagIds || []).map(num).includes(num(params.tagId)))
    if (keyword) {
      list = list.filter((a) =>
        (a.title || '').toLowerCase().includes(keyword) ||
        (a.summary || '').toLowerCase().includes(keyword)
      )
    }
    const page = pageOf(sortedArticles(list), params)
    return ok({ ...page, rows: page.rows.map((a) => decorateArticle(a, db, { withContent: false })) })
  }

  // 文章详情（阅读量 +1）
  let match = url.match(/^\/api\/articles\/(\d+)$/)
  if (match) {
    const id = num(match[1])
    const article = db.articles.find((a) => num(a.id) === id && a.status === 1)
    if (!article) return fail('文章不存在')
    article.viewCount = num(article.viewCount) + 1
    if (!writeDb(db)) return fail('本地存储空间不足，保存阅读量失败')
    return ok(decorateArticle(article, db))
  }

  // 文章评论
  match = url.match(/^\/api\/articles\/(\d+)\/comments$/)
  if (match) {
    const id = num(match[1])
    const comments = db.comments
      .filter((c) => num(c.articleId) === id)
      .sort((a, b) => String(b.createTime).localeCompare(String(a.createTime)))
      .map((c) => {
        const user = db.users.find((u) => u.id === c.userId)
        return {
          ...clone(c),
          nickname: user ? user.nickname : '游客',
          username: user ? user.username : 'guest'
        }
      })
    return ok(comments)
  }

  if (url === '/api/categories') return ok(withCount(db, 'categories'))
  if (url === '/api/tags') return ok(withCount(db, 'tags'))

  return fail(`未实现的本地接口: GET ${url}`, 404)
}

function handlePost(url, body, db) {
  const match = url.match(/^\/api\/articles\/(\d+)\/comments$/)
  if (match) {
    const article = db.articles.find((a) => num(a.id) === num(match[1]))
    if (!article) return fail('文章不存在')
    if (!body.content || !body.content.trim()) return fail('评论内容不能为空')
    const comment = {
      id: nextId(db.comments),
      articleId: num(article.id),
      // 0 表示游客，展示时在评论列表里映射为「游客」
      userId: 0,
      content: body.content.trim(),
      parentId: body.parentId ? num(body.parentId) : null,
      createTime: nowString()
    }
    db.comments.push(comment)
    if (!writeDb(db)) return fail('本地存储空间不足，评论保存失败')
    return ok(comment, '评论成功')
  }

  return fail(`未实现的本地接口: POST ${url}`, 404)
}

async function dispatch(method, url, options = {}) {
  const db = readDb()
  let result
  if (method === 'get') result = handleGet(url, options.params || {}, db)
  else if (method === 'post') result = handlePost(url, options.data || {}, db)
  else result = fail(`不支持的请求方法: ${method}`, 405)
  await wait()
  return result
}

const request = {
  get: (url, options) => dispatch('get', url, options),
  post: (url, data, options) => dispatch('post', url, data, options)
}

export default request
