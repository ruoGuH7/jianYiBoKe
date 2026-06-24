import request from '@/utils/request'

// 获取前台公开的文章分页列表
export function getArticlePage(params) {
  return request.get('/api/articles', { params })
}

//获取后台管理端的文章分页列表（可能包含未发布、待审核等所有状态的文章）
export function getAdminArticlePage(params) {
  return request.get('/api/articles/admin', { params })
}

// 获取文章详情
export function getArticleById(id) {
  return request.get(`/api/articles/${id}`)
}

//新增一篇文章
export function saveArticle(data) {
  return request.post('/api/articles', data)
}

//更新指定 ID 的文章内容
export function updateArticle(id, data) {
  return request.put(`/api/articles/${id}`, data)
}


export function deleteArticle(id) {
  return request.delete(`/api/articles/${id}`)
}
