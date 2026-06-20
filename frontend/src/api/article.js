import request from '@/utils/request'

export function getArticlePage(params) {
  return request.get('/api/articles', { params })
}

export function getAdminArticlePage(params) {
  return request.get('/api/articles/admin', { params })
}

export function getArticleById(id) {
  return request.get(`/api/articles/${id}`)
}

export function saveArticle(data) {
  return request.post('/api/articles', data)
}

export function updateArticle(id, data) {
  return request.put(`/api/articles/${id}`, data)
}

export function deleteArticle(id) {
  return request.delete(`/api/articles/${id}`)
}
