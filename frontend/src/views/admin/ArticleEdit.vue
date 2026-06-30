<template>
  <div class="article-edit">
    <el-card>
      <template #header>
        <span>{{ isEdit ? '编辑文章' : '写文章' }}</span>
      </template>
      <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入文章标题" />
        </el-form-item>
        <el-form-item label="分类" prop="categoryId">
          <el-select v-model="form.categoryId" placeholder="请选择分类" clearable>
            <el-option v-for="cat in articleStore.categories" :key="cat.id" :label="cat.name" :value="cat.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="标签">
          <el-select v-model="form.tagIds" multiple placeholder="请选择标签" style="width: 100%">
            <el-option v-for="tag in articleStore.tags" :key="tag.id" :label="tag.name" :value="tag.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="摘要">
          <el-input v-model="form.summary" type="textarea" :rows="3" placeholder="文章摘要（可选）" maxlength="500" show-word-limit />
        </el-form-item>
        <el-form-item label="封面图">
          <div class="cover-upload">
            <el-upload
              class="avatar-uploader"
              action="/api/upload/image"
              :headers="uploadHeaders"
              :show-file-list="false"
              :on-success="handleUploadSuccess"
              :before-upload="beforeUpload"
            >
              <img v-if="form.coverImage" :src="form.coverImage" class="avatar" />
              <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
            </el-upload>
            <div class="cover-tip">点击上传封面图（支持 JPG/PNG，不超过 5MB）</div>
          </div>
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio :label="1">发布</el-radio>
            <el-radio :label="0">草稿</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="内容" prop="content" class="editor-form-item">
          <md-editor
            v-model="form.content"
            :toolbars="toolbars"
            style="height: 500px"
            placeholder="请输入文章内容（支持 Markdown 语法）"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="submitting" @click="submitForm">保存</el-button>
          <el-button @click="$router.back()">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useArticleStore } from '@/store/article'
import { useAuthStore } from '@/store/auth'
import { saveArticle, updateArticle, getArticleById } from '@/api/article'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { MdEditor } from 'md-editor-v3'

const route = useRoute()
const router = useRouter()
const articleStore = useArticleStore()
const authStore = useAuthStore()
const formRef = ref(null)
const submitting = ref(false)

// 上传请求头（携带 token）
const uploadHeaders = computed(() => ({
  Authorization: `Bearer ${authStore.token}`
}))

// Markdown 编辑器工具栏配置
const toolbars = [
  'bold', 'italic', 'underline', 'strikeThrough', '-',
  'title', 'h1', 'h2', 'h3', '-',
  'unorderedList', 'orderedList', 'checkedList', '-',
  'quote', 'code', 'codeRow', '-',
  'link', 'image', 'table', '-',
  'preview', 'fullscreen'
]

const isEdit = ref(false)
const editId = ref(null)

if (route.params.id) {
  isEdit.value = true
  editId.value = route.params.id
}

const form = reactive({
  title: '',
  content: '',
  summary: '',
  coverImage: '',
  categoryId: null,
  status: 1,
  tagIds: []
})

const rules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  content: [{ required: true, message: '请输入内容', trigger: 'blur' }]
}

// 上传成功回调
function handleUploadSuccess(response) {
  if (response.code === 200 && response.data?.url) {
    form.coverImage = response.data.url
    ElMessage.success('封面上传成功')
  } else {
    ElMessage.error(response.message || '上传失败')
  }
}

// 上传前校验
function beforeUpload(file) {
  const isImage = file.type.startsWith('image/')
  const isLt5M = file.size / 1024 / 1024 < 5

  if (!isImage) {
    ElMessage.error('只能上传图片文件')
    return false
  }
  if (!isLt5M) {
    ElMessage.error('图片大小不能超过 5MB')
    return false
  }
  return true
}

async function submitForm() {
  try {
    await formRef.value.validate()
  } catch {
    return
  }
  submitting.value = true
  try {
    let res
    const data = { ...form }
    if (isEdit.value) {
      res = await updateArticle(editId.value, data)
    } else {
      res = await saveArticle(data)
    }
    if (res.data.code === 200) {
      ElMessage.success(isEdit.value ? '更新成功' : '创建成功')
      router.push('/admin/articles')
    } else {
      ElMessage.error(res.data.message)
    }
  } catch {
    ElMessage.error('操作失败')
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  await Promise.all([articleStore.fetchCategories(), articleStore.fetchTags()])
  if (editId.value) {
    try {
      const res = await getArticleById(editId.value)
      if (res.data.code === 200) {
        const article = res.data.data
        form.title = article.title
        form.content = article.content
        form.summary = article.summary || ''
        form.coverImage = article.coverImage || ''
        form.categoryId = article.categoryId
        form.status = article.status
        form.tagIds = (article.tags || []).map(t => t.id)
      }
    } catch {
      ElMessage.error('加载文章失败')
    }
  }
})
</script>

<style scoped>
.cover-upload {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}
.avatar-uploader :deep(.el-upload) {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  width: 150px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: border-color 0.3s;
}
.avatar-uploader :deep(.el-upload:hover) {
  border-color: #409eff;
}
.avatar {
  display: flex;
  width: 150px;
  height: 100px;
  object-fit: cover;
  display: block;
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
}
.cover-tip {
  font-size: 12px;
  color: #909399;
  align-self: center;
}
.editor-form-item :deep(.md-editor) {
  border: 1px solid var(--el-border-color);
  border-radius: 4px;
}
</style>
