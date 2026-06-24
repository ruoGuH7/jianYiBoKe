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
           <!-- <el-upload
            class="avatar-upload"
            action=""
            :show-file-list="false"
            :on-success="handleUploadSuccess"
            :before-upload="handleUploadBefore" 
           >
          <img v-if="form.coverImage" :src="form.coverImage" class="avatar" />
          <el-icon v-else class="avatar-uploader-icon"><Pius/></el-icon>
          </el-upload> -->
          <el-upload>
            <img v-if="form.coverImage" :src="form.coverImage" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon"><Pius/></el-icon>
          </el-upload>
          <el-input v-model="form.coverImage" placeholder="封面图URL（可选）" />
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
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useArticleStore } from '@/store/article'
import { saveArticle, updateArticle, getArticleById } from '@/api/article'
import { ElMessage, ElUpload } from 'element-plus'
import { MdEditor } from 'md-editor-v3'

const route = useRoute()
const router = useRouter()
const articleStore = useArticleStore()
const formRef = ref(null)
const submitting = ref(false)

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
.editor-form-item :deep(.md-editor) {
  border: 1px solid var(--el-border-color);
  border-radius: 4px;
}
</style>
