<template>
  <div class="tag-manage">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>标签管理</span>
          <el-button type="primary" size="small" @click="openForm()">新增标签</el-button>
        </div>
      </template>
      <el-table :data="tableData" border stripe style="width: 100%">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column prop="name" label="标签名称" min-width="200" />
        <el-table-column prop="articleCount" label="文章数" width="80" />
        <el-table-column prop="createTime" label="创建时间" width="160">
          <template #default="{ row }">{{ row.createTime?.replace('T', ' ').substring(0, 16) }}</template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" width="150">
          <template #default="{ row }">
            <el-button link type="info" @click="openForm(row.id)">编辑</el-button>
            <el-button link type="danger" @click="handleDelete(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑标签' : '新增标签'" width="400px" @close="resetForm">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入标签名称" />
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
import { getTags, saveTag, updateTag, deleteTag } from '@/api/tag'
import { ElMessage, ElMessageBox } from 'element-plus'

const tableData = ref([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const editId = ref(null)
const formRef = ref(null)
const form = reactive({ name: '' })
const rules = {
  name: [{ required: true, message: '标签名称不能为空', trigger: 'blur' }]
}

async function loadData() {
  try {
    const res = await getTags()
    if (res.data.code === 200) {
      tableData.value = res.data.data
    }
  } catch {
    ElMessage.error('加载标签失败')
  }
}

async function openForm(id) {
  if (id) {
    isEdit.value = true
    editId.value = id
    const tag = tableData.value.find(t => t.id === id)
    if (tag) form.name = tag.name
  }
  dialogVisible.value = true
}

function resetForm() {
  isEdit.value = false
  editId.value = null
  form.name = ''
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
    res = await updateTag(editId.value, form)
  } else {
    res = await saveTag(form)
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
  ElMessageBox.confirm('确认删除该标签吗？', '提示', { type: 'warning' })
    .then(async () => {
      const res = await deleteTag(id)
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
.tag-manage :deep(.el-card) {
  border-radius: 16px !important;
}
.tag-manage :deep(.el-table) {
  border-radius: 12px;
  overflow: hidden;
}
.tag-manage :deep(.el-table th.el-table__cell) {
  background: #fafbfc;
  color: #444;
  font-weight: 600;
}
.tag-manage :deep(.el-table--striped .el-table__body tr.el-table__row--striped td.el-table__cell) {
  background: #fafbfd;
}
.tag-manage :deep(.el-table__body tr:hover > td.el-table__cell) {
  background: rgba(64,158,255,0.03);
}
.tag-manage :deep(.el-dialog) {
  border-radius: 16px;
}
</style>
