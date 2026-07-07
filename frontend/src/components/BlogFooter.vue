<template>
  <footer class="blog-footer">
    <div class="footer-wave">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path d="M0,30 C240,50 480,10 720,30 C960,50 1200,10 1440,30 L1440,60 L0,60 Z" fill="currentColor"/>
      </svg>
    </div>
    <div class="footer-content">
      <div class="container footer-inner">
        <div class="footer-brand">
          <span class="brand-icon">✦</span>
          <h3>我的博客</h3>
          <p>记录思考，分享技术</p>
        </div>
        <div class="footer-links">
          <a href="#" @click.prevent="$router.push('/')">首页</a>
          <a href="#" @click.prevent="$router.push('/admin')">管理</a>
          <a href="#" @click.prevent>关于</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 我的博客</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.blog-footer {
  position: relative;
  margin-top: 60px;
}

.footer-wave {
  color: #1a1a2e;
  line-height: 0;
}
.footer-wave svg {
  width: 100%;
  height: 50px;
  display: block;
}

.footer-content {
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
  color: #ccc;
  padding: 40px 0 24px;
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 32px;
  margin-bottom: 28px;
}

.footer-brand {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.brand-icon {
  font-size: 24px;
  background: linear-gradient(135deg, #409eff, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.footer-brand h3 {
  color: #fff;
  font-size: 18px;
  margin: 0;
}
.footer-brand p {
  color: #8892b0;
  font-size: 13px;
  margin: 0;
}

.footer-links {
  display: flex;
  gap: 24px;
}
.footer-links a {
  color: #8892b0;
  font-size: 14px;
  transition: color 0.3s;
  position: relative;
}
.footer-links a::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 1px;
  background: linear-gradient(90deg, #409eff, #a855f7);
  transition: width 0.3s;
}
.footer-links a:hover {
  color: #ccd6f6;
}
.footer-links a:hover::after {
  width: 100%;
}

.footer-bottom {
  text-align: center;
  border-top: 1px solid rgba(255,255,255,0.06);
  padding-top: 16px;
}
.footer-bottom p {
  color: #5a6a8a;
  font-size: 12px;
  margin: 0;
}
</style>
