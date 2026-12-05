import request from '@/utils/request'

// 获取前台公开的文章分页列表
export function getArticlePage(params) {
  return request.get('/api/articles', { params })
}

// 获取文章详情
export function getArticleById(id) {
  return request.get(`/api/articles/${id}`)
}
