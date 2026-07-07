<template>
  <div class="category-manage">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>分类管理</span>
          <el-button type="primary" size="small" @click="openForm()">新增分类</el-button>
        </div>
      </template>
      <el-table :data="tableData" border stripe style="width: 100%">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column prop="name" label="分类名称" min-width="150" />
        <el-table-column prop="description" label="描述" min-width="200" show-overflow-tooltip />
        <el-table-column prop="articleCount" label="文章数" width="80" />
        <el-table-column prop="createTime" label="创建时间" width="160">
          <template #default="{ row }">{{ row.createTime?.replace('T', ' ').substring(0, 16) }}</template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" width="150">
          <template #default="{ row }">
            <el-button link type="primary" @click="openForm(row.id)">编辑</el-button>
            <el-button link type="danger" @click="handleDelete(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑分类' : '新增分类'" width="500px" @close="resetForm">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入分类名称" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" placeholder="分类描述（可选）" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { getCategories, saveCategory, updateCategory, deleteCategory } from '@/api/category'
import { ElMessage, ElMessageBox } from 'element-plus'

const tableData = ref([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const editId = ref(null)
const formRef = ref(null)
const form = reactive({ name: '', description: '' })
const rules = {
  name: [{ required: true, message: '分类名称不能为空', trigger: 'blur' }]
}

async function loadData() {
  try {
    const res = await getCategories()
    if (res.data.code === 200) {
      tableData.value = res.data.data
    }
  } catch {
    ElMessage.error('加载分类失败')
  }
}

async function openForm(id) {
  if (id) {
    isEdit.value = true
    editId.value = id
    const cat = tableData.value.find(c => c.id === id)
    if (cat) {
      form.name = cat.name
      form.description = cat.description || ''
    }
  }
  dialogVisible.value = true
}

function resetForm() {
  isEdit.value = false
  editId.value = null
  form.name = ''
  form.description = ''
  if (formRef.value) formRef.value.clearValidate()
}

async function submitForm() {
  try {
    await formRef.value.validate()
  } catch {
    return
  }
  let res
  if (isEdit.value) {
    res = await updateCategory(editId.value, form)
  } else {
    res = await saveCategory(form)
  }
  if (res.data.code === 200) {
    ElMessage.success(isEdit.value ? '修改成功' : '新增成功')
    dialogVisible.value = false
    loadData()
  } else {
    ElMessage.error(res.data.message)
  }
}

function handleDelete(id) {
  ElMessageBox.confirm('确认删除该分类吗？', '提示', { type: 'warning' })
    .then(async () => {
      const res = await deleteCategory(id)
      if (res.data.code === 200) {
        ElMessage.success('删除成功')
        loadData()
      } else {
        ElMessage.error(res.data.message)
      }
    })
    .catch(() => {})
}

onMounted(() => loadData())
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.category-manage :deep(.el-card) {
  border-radius: 16px !important;
}
.category-manage :deep(.el-table) {
  border-radius: 12px;
  overflow: hidden;
}
.category-manage :deep(.el-table th.el-table__cell) {
  background: #fafbfc;
  color: #444;
  font-weight: 600;
}
.category-manage :deep(.el-table--striped .el-table__body tr.el-table__row--striped td.el-table__cell) {
  background: #fafbfd;
}
.category-manage :deep(.el-table__body tr:hover > td.el-table__cell) {
  background: rgba(64,158,255,0.03);
}
.category-manage :deep(.el-dialog) {
  border-radius: 16px;
}
</style>
