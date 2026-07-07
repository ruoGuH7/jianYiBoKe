import request from '@/utils/request'

export function getComments(articleId) {
  return request.get(`/api/articles/${articleId}/comments`)
}

export function addComment(articleId, data) {
  return request.post(`/api/articles/${articleId}/comments`, data)
}

export function getCommentCount() {
  return request.get('/api/admin/comments/count')
}
