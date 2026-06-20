import request from '@/utils/request'

export function getTags() {
  return request.get('/api/tags')
}

export function saveTag(data) {
  return request.post('/api/tags', data)
}

export function updateTag(id, data) {
  return request.put(`/api/tags/${id}`, data)
}

export function deleteTag(id) {
  return request.delete(`/api/tags/${id}`)
}
