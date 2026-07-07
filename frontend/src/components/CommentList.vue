<template>
  <div class="comment-section">
    <div class="comment-header">
      <h3>
        <el-icon><ChatDotRound /></el-icon>
        评论 <span class="comment-count">{{ comments.length }}</span>
      </h3>
    </div>

    <div v-if="authStore.isLoggedIn" class="comment-form">
      <div class="form-row">
        <div class="form-avatar">
          {{ (authStore.user?.nickname || authStore.user?.username || '?')[0] }}
        </div>
        <div class="form-input-wrap">
          <el-input
            v-model="commentContent"
            type="textarea"
            :rows="3"
            placeholder="写下你的评论..."
            maxlength="500"
            show-word-limit
            class="comment-textarea"
          />
          <div class="form-actions">
            <span class="form-hint">支持 Markdown 语法</span>
            <el-button type="primary" @click="submitComment" :loading="submitting" round>
              发表评论
            </el-button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="login-tip">
      <div class="tip-icon">
        <el-icon><ChatLineSquare /></el-icon>
      </div>
      <p>登录后才能发表评论</p>
      <el-button type="primary" round @click="$router.push('/login')">立即登录</el-button>
    </div>

    <div v-if="comments.length === 0" class="no-comments">
      <div class="empty-icon">
        <el-icon><ChatDotSquare /></el-icon>
      </div>
      <p>暂无评论，来抢沙发吧~</p>
    </div>

    <div class="comment-list">
      <div v-for="(comment, index) in comments" :key="comment.id" class="comment-item" :style="{ animationDelay: index * 0.05 + 's' }">
        <div class="comment-avatar">
          <span class="avatar-text">{{ (comment.nickname || comment.username || '?')[0] }}</span>
        </div>
        <div class="comment-body">
          <div class="comment-header-row">
            <span class="comment-author">{{ comment.nickname || comment.username }}</span>
            <span class="comment-time">{{ formatTime(comment.createTime) }}</span>
          </div>
          <div class="comment-text">{{ comment.content }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/store/auth'
import { addComment } from '@/api/comment'
import { ElMessage } from 'element-plus'
import { ChatDotRound, ChatLineSquare, ChatDotSquare } from '@element-plus/icons-vue'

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
  margin-top: 10px;
}

/* Header */
.comment-header h3 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  color: #2c3e50;
  margin-bottom: 24px;
}
.comment-header .el-icon {
  color: #409eff;
}
.comment-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #409eff, #a855f7);
  color: #fff;
  font-size: 12px;
  min-width: 22px;
  height: 22px;
  border-radius: 11px;
  padding: 0 6px;
}

/* Form */
.comment-form {
  margin-bottom: 28px;
}
.form-row {
  display: flex;
  gap: 14px;
}
.form-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #409eff, #a855f7);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 15px;
  flex-shrink: 0;
}
.form-input-wrap {
  flex: 1;
}
.comment-textarea :deep(.el-textarea__inner) {
  border-radius: 12px;
  background: #f8fafc;
  border-color: #e8ecf1;
  transition: all 0.3s;
  resize: none;
}
.comment-textarea :deep(.el-textarea__inner):focus {
  border-color: #409eff;
  box-shadow: 0 0 0 3px rgba(64,158,255,0.1);
  background: #fff;
}
.form-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
}
.form-hint {
  font-size: 12px;
  color: #b0b8c6;
}

/* Login tip */
.login-tip {
  text-align: center;
  padding: 32px;
  background: linear-gradient(135deg, #f8fafc, #f0f4ff);
  border-radius: 12px;
  margin-bottom: 24px;
  border: 1px dashed #dce3ed;
}
.tip-icon {
  font-size: 32px;
  color: #c0c8d4;
  margin-bottom: 8px;
}
.login-tip p {
  color: #909399;
  margin-bottom: 12px;
}

/* No comments */
.no-comments {
  text-align: center;
  padding: 40px;
  color: #c0c8d4;
}
.empty-icon {
  font-size: 40px;
  margin-bottom: 10px;
}
.no-comments p {
  color: #b0b8c6;
}

/* Comment items */
.comment-list {
  display: flex;
  flex-direction: column;
  gap: 0;
}
.comment-item {
  display: flex;
  gap: 14px;
  padding: 18px 0;
  border-bottom: 1px solid #f2f3f5;
  animation: fadeInUp 0.4s ease both;
}
.comment-item:last-child {
  border-bottom: none;
}
.comment-avatar {
  flex-shrink: 0;
}
.avatar-text {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: linear-gradient(135deg, #e8f4fd, #dce9ff);
  color: #409eff;
  font-weight: 700;
  font-size: 16px;
}
.comment-item:nth-child(odd) .avatar-text {
  background: linear-gradient(135deg, #f3e8ff, #e8d5ff);
  color: #a855f7;
}

.comment-body {
  flex: 1;
  min-width: 0;
}
.comment-header-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 6px;
}
.comment-author {
  font-weight: 600;
  color: #2c3e50;
  font-size: 14px;
}
.comment-time {
  font-size: 12px;
  color: #c0c8d4;
}
.comment-text {
  color: #555;
  line-height: 1.7;
  font-size: 14px;
  word-break: break-word;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>
