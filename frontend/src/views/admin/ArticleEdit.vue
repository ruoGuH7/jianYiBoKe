<template>
  <div class="article-edit">
    <el-card class="edit-card">
      <template #header>
        <div class="edit-header">
          <span class="edit-title">{{ isEdit ? '编辑文章' : '写文章' }}</span>
          <span class="edit-hint">支持 Markdown 语法</span>
        </div>
      </template>
      <el-form :model="form" :rules="rules" ref="formRef" label-width="80px" class="edit-form">
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入文章标题" size="large" class="title-input" />
        </el-form-item>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="分类" prop="categoryId">
              <el-select v-model="form.categoryId" placeholder="请选择分类" clearable style="width: 100%">
                <el-option v-for="cat in articleStore.categories" :key="cat.id" :label="cat.name" :value="cat.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态">
              <el-radio-group v-model="form.status">
                <el-radio :label="1" class="radio-publish">发布</el-radio>
                <el-radio :label="0" class="radio-draft">草稿</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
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
              :http-request="handleUploadRequest"
              :show-file-list="false"
              :on-success="handleUploadSuccess"
              :before-upload="beforeUpload"
            >
              <img v-if="form.coverImage" :src="form.coverImage" class="avatar" />
              <div v-else class="upload-placeholder">
                <el-icon :size="28"><Plus /></el-icon>
                <span>上传封面</span>
              </div>
            </el-upload>
            <div class="cover-tip">点击上传封面图（支持 JPG/PNG，不超过 5MB）</div>
          </div>
        </el-form-item>
        <el-form-item label="内容" prop="content" class="editor-form-item">
          <md-editor
            v-model="form.content"
            :toolbars="toolbars"
            style="height: 520px"
            placeholder="请输入文章内容（支持 Markdown 语法）"
          />
        </el-form-item>
        <el-form-item>
          <div class="form-actions">
            <el-button type="primary" :loading="submitting" @click="submitForm" size="large" class="btn-submit">
              <el-icon><Check /></el-icon> {{ isEdit ? '更新文章' : '发布文章' }}
            </el-button>
            <el-button @click="$router.back()" size="large">取消</el-button>
          </div>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useArticleStore } from '@/store/article'
import { saveArticle, updateArticle, getArticleById } from '@/api/article'
import { uploadImage } from '@/api/upload'
import { ElMessage } from 'element-plus'
import { Plus, Check } from '@element-plus/icons-vue'
import { MdEditor } from 'md-editor-v3'

const route = useRoute()
const router = useRouter()
const articleStore = useArticleStore()
const formRef = ref(null)
const submitting = ref(false)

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

// 拦截 el-upload 的默认请求，改成本地压缩并直接回调成功
async function handleUploadRequest(options) {
  const res = await uploadImage(options.file)
  if (res.code === 200) {
    options.onSuccess(res)
  } else {
    options.onError(new Error(res.message))
    ElMessage.error(res.message)
  }
}

function handleUploadSuccess(response) {
  if (response.code === 200 && response.data?.url) {
    form.coverImage = response.data.url
    ElMessage.success('封面上传成功')
  } else {
    ElMessage.error(response.message || '上传失败')
  }
}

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
.article-edit {
  max-width: 960px;
}
.edit-card {
  border-radius: 16px !important;
}
.edit-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.edit-title {
  font-weight: 700;
  font-size: 16px;
}
.edit-hint {
  font-size: 12px;
  color: #b0b8c6;
  background: #f5f7fa;
  padding: 4px 10px;
  border-radius: 6px;
}

.edit-form {
  margin-top: 8px;
}
.title-input :deep(.el-input__wrapper) {
  border-radius: 10px;
}

/* Radio buttons */
.radio-publish :deep(.el-radio__input.is-checked .el-radio__inner) {
  background: #409eff;
  border-color: #409eff;
}
.radio-draft :deep(.el-radio__input.is-checked .el-radio__inner) {
  background: #909399;
  border-color: #909399;
}

/* Upload */
.cover-upload {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}
.avatar-uploader :deep(.el-upload) {
  border: 2px dashed #d9d9d9;
  border-radius: 12px;
  cursor: pointer;
  width: 160px;
  height: 110px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: all 0.3s;
}
.avatar-uploader :deep(.el-upload:hover) {
  border-color: #409eff;
  background: rgba(64,158,255,0.02);
}
.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #b0b8c6;
  font-size: 12px;
}
.avatar {
  width: 160px;
  height: 110px;
  object-fit: cover;
  display: block;
}
.cover-tip {
  font-size: 12px;
  color: #909399;
  align-self: center;
}

/* Editor */
.editor-form-item :deep(.md-editor) {
  border: 1px solid #e4e7ed;
  border-radius: 10px;
  overflow: hidden;
}

/* Submit */
.form-actions {
  display: flex;
  gap: 12px;
}
.btn-submit {
  border-radius: 10px !important;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
</style>
