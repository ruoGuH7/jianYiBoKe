<template>
  <div class="comment-section">
    <h3>评论 ({{ comments.length }})</h3>
    <div v-if="authStore.isLoggedIn" class="comment-form">
      <el-input
        v-model="commentContent"
        type="textarea"
        :rows="3"
        placeholder="写下你的评论..."
        maxlength="500"
        show-word-limit
      />
      <el-button type="primary" @click="submitComment" :loading="submitting" style="margin-top: 10px">
        发表评论
      </el-button>
    </div>
    <div v-else class="login-tip">
      <el-button link type="primary" @click="$router.push('/login')">登录后发表评论</el-button>
    </div>
    <div v-if="comments.length === 0" class="no-comments">
      <p>暂无评论，来抢沙发吧~</p>
    </div>
    <div v-for="comment in comments" :key="comment.id" class="comment-item">
      <div class="comment-avatar">
        <el-avatar :size="40">{{ (comment.nickname || comment.username || '?')[0] }}</el-avatar>
      </div>
      <div class="comment-body">
        <div class="comment-header">
          <span class="comment-author">{{ comment.nickname || comment.username }}</span>
          <span class="comment-time">{{ formatTime(comment.createTime) }}</span>
        </div>
        <div class="comment-text">{{ comment.content }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/store/auth'
import { addComment } from '@/api/comment'
import { ElMessage } from 'element-plus'

const props = defineProps({
  comments: { type: Array, default: () => [] },
  articleId: { type: [Number, String], required: true }
})
const emit = defineEmits(['refresh'])

const authStore = useAuthStore()
const commentContent = ref('')
const submitting = ref(false)

async function submitComment() {
  if (!commentContent.value.trim()) {
    ElMessage.warning('请输入评论内容')
    return
  }
  submitting.value = true
  try {
    const res = await addComment(props.articleId, { content: commentContent.value })
    if (res.data.code === 200) {
      ElMessage.success('评论成功')
      commentContent.value = ''
      emit('refresh')
    } else {
      ElMessage.error(res.data.message)
    }
  } catch {
    ElMessage.error('评论失败')
  } finally {
    submitting.value = false
  }
}

function formatTime(time) {
  if (!time) return ''
  return time.replace('T', ' ').substring(0, 16)
}
</script>

<style scoped>
.comment-section {
  margin-top: 30px;
}
.comment-section h3 {
  margin-bottom: 20px;
  font-size: 18px;
}
.comment-form {
  margin-bottom: 20px;
}
.login-tip {
  text-align: center;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 4px;
  margin-bottom: 20px;
}
.no-comments {
  text-align: center;
  color: #999;
  padding: 30px;
}
.comment-item {
  display: flex;
  gap: 12px;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}
.comment-body {
  flex: 1;
}
.comment-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 6px;
}
.comment-author {
  font-weight: 600;
  color: #333;
}
.comment-time {
  font-size: 12px;
  color: #999;
}
.comment-text {
  color: #555;
  line-height: 1.6;
}
</style>
