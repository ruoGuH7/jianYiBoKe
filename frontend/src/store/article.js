import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCategories } from '@/api/category'
import { getTags } from '@/api/tag'

export const useArticleStore = defineStore('article', () => {
  const categories = ref([])
  const tags = ref([])

  async function fetchCategories() {
    try {
      const res = await getCategories()
      if (res.data.code === 200) {
        categories.value = res.data.data
      }
    } catch { }
  }

  async function fetchTags() {
    try {
      const res = await getTags()
      if (res.data.code === 200) {
        tags.value = res.data.data
      }
    } catch { }
  }

  return { categories, tags, fetchCategories, fetchTags }
})
