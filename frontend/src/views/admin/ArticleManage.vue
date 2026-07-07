<template>
  <div class="article-manage">
    <el-card class="search-card">
      <el-form :inline="true" :model="queryParams">
        <el-form-item label="关键词">
          <el-input v-model="queryParams.keyword" placeholder="搜索标题" clearable />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="queryParams.categoryId" placeholder="全部分类" clearable style="width: 150px">
            <el-option v-for="cat in articleStore.categories" :key="cat.id" :label="cat.name" :value="cat.id" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="resetSearch">重置</el-button>
          <el-button type="success" @click="$router.push('/admin/articles/create')">写文章</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="table-card">
      <el-table :data="tableData" border stripe style="width: 100%">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column prop="title" label="标题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="categoryName" label="分类" width="100">
          <template #default="{ row }">
            <el-tag v-if="row.categoryName" size="small">{{ row.categoryName }}</el-tag>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
              {{ row.status === 1 ? '已发布' : '草稿' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="viewCount" label="阅读" width="70" />
        <el-table-column prop="createTime" label="创建时间" width="160">
          <template #default="{ row }">{{ row.createTime?.replace('T', ' ').substring(0, 16) }}</template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" width="180">
          <template #default="{ row }">
            <el-button link type="primary" @click="$router.push(`/article/${row.id}`)">查看</el-button>
            <el-button link type="warning" @click="$router.push(`/admin/articles/${row.id}/edit`)">编辑</el-button>
            <el-button link type="danger" @click="handleDelete(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-model:current-page="queryParams.page"
        v-model:page-size="queryParams.size"
        :page-sizes="[5, 10, 20, 50]"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="loadData"
        @current-change="loadData"
        style="margin-top: 20px; justify-content: flex-end"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { getAdminArticlePage, deleteArticle } from '@/api/article'
import { useArticleStore } from '@/store/article'
import { ElMessage, ElMessageBox } from 'element-plus'

const articleStore = useArticleStore()
const tableData = ref([])
const total = ref(0)
const queryParams = reactive({
  page: 1,
  size: 10,
  keyword: '',
  categoryId: null
})

async function loadData() {
  try {
    const res = await getAdminArticlePage(queryParams)
    if (res.data.code === 200) {
      tableData.value = res.data.data.rows
      total.value = res.data.data.total
    } else {
      ElMessage.error(res.data.message)
    }
  } catch {
    ElMessage.error('加载数据失败')
  }
}

function handleSearch() {
  queryParams.page = 1
  loadData()
}

function resetSearch() {
  queryParams.keyword = ''
  queryParams.categoryId = null
  queryParams.page = 1
  loadData()
}

function handleDelete(id) {
  ElMessageBox.confirm('确认删除该文章吗？删除后不可恢复。', '提示', { type: 'warning' })
    .then(async () => {
      const res = await deleteArticle(id)
      if (res.data.code === 200) {
        ElMessage.success('删除成功')
        loadData()
      } else {
        ElMessage.error(res.data.message)
      }
    })
    .catch(() => {})
}

onMounted(async () => {
  await articleStore.fetchCategories()
  loadData()
})
</script>

<style scoped>
.search-card {
  margin-bottom: 20px;
  border-radius: 16px !important;
}
.search-card :deep(.el-card__body) {
  padding: 20px 24px;
}
.table-card {
  border-radius: 16px !important;
}
.table-card :deep(.el-table) {
  border-radius: 12px;
  overflow: hidden;
}
.table-card :deep(.el-table th.el-table__cell) {
  background: #fafbfc;
  color: #444;
  font-weight: 600;
}
.table-card :deep(.el-table--striped .el-table__body tr.el-table__row--striped td.el-table__cell) {
  background: #fafbfd;
}
.table-card :deep(.el-table__body tr:hover > td.el-table__cell) {
  background: rgba(64,158,255,0.03);
}
.table-card :deep(.el-pagination) {
  padding: 8px 0;
}
.table-card :deep(.el-pagination.is-background .el-pager li.is-active) {
  background: linear-gradient(135deg, #409eff, #a855f7);
}
</style>
