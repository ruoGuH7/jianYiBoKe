/**
 * 纯前端请求模拟器。
 *
 * 页面仍然按原来的方式调用 api/*.js，得到的响应也是
 * { data: { code, message, data } }，但所有“接口”都在浏览器本地完成，
 * 不再依赖 axios、Spring Boot 或任何网络服务。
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
  // 文章列表（前台：只看已发布）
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

  // 文章列表（管理端：含草稿）
  if (url === '/api/articles/admin') {
    const keyword = (params.keyword || '').trim().toLowerCase()
    let list = db.articles
    if (params.categoryId) list = list.filter((a) => num(a.categoryId) === num(params.categoryId))
    if (keyword) list = list.filter((a) => (a.title || '').toLowerCase().includes(keyword))
    const page = pageOf(sortedArticles(list), params)
    return ok({ ...page, rows: page.rows.map((a) => decorateArticle(a, db, { withContent: false })) })
  }

  // 文章详情（模拟原后端：阅读量 +1）
  let match = url.match(/^\/api\/articles\/(\d+)$/)
  if (match) {
    const id = num(match[1])
    const article = db.articles.find((a) => num(a.id) === id)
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

  if (url === '/api/admin/comments/count') return ok(db.comments.length)

  if (url === '/api/categories') return ok(withCount(db, 'categories'))
  if (url === '/api/tags') return ok(withCount(db, 'tags'))

  return fail(`未实现的本地接口: GET ${url}`, 404)
}

function handlePost(url, body, db) {
  if (url === '/api/articles') {
    // 免登录模式：新文章统一归属演示作者「博主」
    const article = {
      id: nextId(db.articles),
      title: body.title,
      content: body.content || '',
      summary: body.summary || '',
      coverImage: body.coverImage || '',
      categoryId: body.categoryId ? num(body.categoryId) : null,
      userId: 1,
      status: body.status == null ? 1 : num(body.status),
      viewCount: 0,
      createTime: nowString(),
      updateTime: nowString(),
      tagIds: (body.tagIds || []).map(num)
    }
    db.articles.push(article)
    if (!writeDb(db)) return fail('本地存储空间不足，文章保存失败')
    return ok(decorateArticle(article, db), '创建成功')
  }

  let match = url.match(/^\/api\/articles\/(\d+)\/comments$/)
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

  if (url === '/api/categories') {
    const name = (body.name || '').trim()
    if (!name) return fail('分类名称不能为空')
    if (db.categories.some((c) => c.name === name)) return fail('分类名称已存在')
    const category = { id: nextId(db.categories), name, description: body.description || '', createTime: nowString() }
    db.categories.push(category)
    if (!writeDb(db)) return fail('本地存储空间不足，保存失败')
    return ok(category, '创建成功')
  }

  if (url === '/api/tags') {
    const name = (body.name || '').trim()
    if (!name) return fail('标签名称不能为空')
    if (db.tags.some((t) => t.name === name)) return fail('标签名称已存在')
    const tag = { id: nextId(db.tags), name, createTime: nowString() }
    db.tags.push(tag)
    if (!writeDb(db)) return fail('本地存储空间不足，保存失败')
    return ok(tag, '创建成功')
  }

  return fail(`未实现的本地接口: POST ${url}`, 404)
}

function handlePut(url, body, db) {
  let match = url.match(/^\/api\/articles\/(\d+)$/)
  if (match) {
    const article = db.articles.find((a) => num(a.id) === num(match[1]))
    if (!article) return fail('文章不存在')
    article.title = body.title
    article.content = body.content || ''
    article.summary = body.summary || ''
    if (body.coverImage) article.coverImage = body.coverImage
    article.categoryId = body.categoryId ? num(body.categoryId) : null
    article.status = body.status == null ? 1 : num(body.status)
    article.tagIds = (body.tagIds || []).map(num)
    article.updateTime = nowString()
    if (!writeDb(db)) return fail('本地存储空间不足，文章更新失败')
    return ok(decorateArticle(article, db), '更新成功')
  }

  match = url.match(/^\/api\/categories\/(\d+)$/)
  if (match) {
    const category = db.categories.find((c) => num(c.id) === num(match[1]))
    if (!category) return fail('分类不存在')
    const name = (body.name || '').trim()
    if (db.categories.some((c) => c.name === name && num(c.id) !== num(category.id))) {
      return fail('分类名称已存在')
    }
    category.name = name
    category.description = body.description || ''
    if (!writeDb(db)) return fail('本地存储空间不足，更新失败')
    return ok(category, '更新成功')
  }

  match = url.match(/^\/api\/tags\/(\d+)$/)
  if (match) {
    const tag = db.tags.find((t) => num(t.id) === num(match[1]))
    if (!tag) return fail('标签不存在')
    const name = (body.name || '').trim()
    if (db.tags.some((t) => t.name === name && num(t.id) !== num(tag.id))) {
      return fail('标签名称已存在')
    }
    tag.name = name
    if (!writeDb(db)) return fail('本地存储空间不足，更新失败')
    return ok(tag, '更新成功')
  }

  return fail(`未实现的本地接口: PUT ${url}`, 404)
}

function handleDelete(url, db) {
  let match = url.match(/^\/api\/articles\/(\d+)$/)
  if (match) {
    const id = num(match[1])
    const index = db.articles.findIndex((a) => num(a.id) === id)
    if (index < 0) return fail('文章不存在')
    db.articles.splice(index, 1)
    db.comments = db.comments.filter((c) => num(c.articleId) !== id)
    if (!writeDb(db)) return fail('本地存储空间不足，删除失败')
    return ok(null, '删除成功')
  }

  match = url.match(/^\/api\/categories\/(\d+)$/)
  if (match) {
    const id = num(match[1])
    const index = db.categories.findIndex((c) => num(c.id) === id)
    if (index < 0) return fail('分类不存在')
    db.categories.splice(index, 1)
    db.articles.forEach((a) => {
      if (num(a.categoryId) === id) a.categoryId = null
    })
    if (!writeDb(db)) return fail('本地存储空间不足，删除失败')
    return ok(null, '删除成功')
  }

  match = url.match(/^\/api\/tags\/(\d+)$/)
  if (match) {
    const id = num(match[1])
    const index = db.tags.findIndex((t) => num(t.id) === id)
    if (index < 0) return fail('标签不存在')
    db.tags.splice(index, 1)
    db.articles.forEach((a) => {
      a.tagIds = (a.tagIds || []).filter((tagId) => num(tagId) !== id)
    })
    if (!writeDb(db)) return fail('本地存储空间不足，删除失败')
    return ok(null, '删除成功')
  }

  return fail(`未实现的本地接口: DELETE ${url}`, 404)
}

async function dispatch(method, url, options = {}) {
  const db = readDb()
  let result
  if (method === 'get') result = handleGet(url, options.params || {}, db)
  else if (method === 'post') result = handlePost(url, options.data || {}, db)
  else if (method === 'put') result = handlePut(url, options.data || {}, db)
  else if (method === 'delete') result = handleDelete(url, db)
  else result = fail(`不支持的请求方法: ${method}`, 405)
  await wait()
  return result
}

const request = {
  get: (url, options) => dispatch('get', url, options),
  post: (url, data, options) => dispatch('post', url, data, options),
  put: (url, data, options) => dispatch('put', url, data, options),
  delete: (url, options) => dispatch('delete', url, options)
}

export default request
