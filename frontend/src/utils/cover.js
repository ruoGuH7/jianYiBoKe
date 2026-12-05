/**
 * 封面图工具。
 *
 * 纯前端项目没有真实图片资源，封面统一用内联 SVG 生成。
 * 关键点：所有文字都居中排版，缩略图被 object-fit: cover 横向裁切时也不会丢字。
 */

const PALETTES = [
  ['#38bdf8', '#a78bfa'],
  ['#0ea5e9', '#2563eb'],
  ['#f43f5e', '#f59e0b'],
  ['#8b5cf6', '#ec4899'],
  ['#14b8a6', '#0ea5e9'],
  ['#fb7185', '#f59e0b']
]

const XML_ESCAPE = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;'
}

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, (char) => XML_ESCAPE[char])
}

export function paletteFor(seed = 0, text = '') {
  const key = `${seed || ''}${text || ''}` || 'blog'
  let hash = 0
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) | 0
  }
  return PALETTES[Math.abs(hash) % PALETTES.length]
}

/** 生成一张 1200x600 的封面，文字在中间 600px 安全区内 */
export function createCover(label, from, to) {
  const raw = String(label || 'BLOG NOTES').trim()
  // 放宽长度并按标题长度自适应字号，避免 Spring Boot 这类 11 字符标题被截断
  const title = escapeXml(raw.slice(0, 14))
  const fontSize = Math.max(44, Math.min(72, Math.floor(680 / Math.max(raw.length, 1))))
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600" viewBox="0 0 1200 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient><pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/></pattern></defs><rect width="1200" height="600" fill="url(#g)"/><rect width="1200" height="600" fill="url(#grid)"/><circle cx="980" cy="110" r="220" fill="rgba(255,255,255,0.08)"/><circle cx="190" cy="510" r="260" fill="rgba(255,255,255,0.05)"/><g text-anchor="middle" font-family="sans-serif"><text x="600" y="300" font-size="${fontSize}" font-weight="bold" fill="rgba(255,255,255,0.95)">${title}</text><text x="600" y="360" font-size="24" letter-spacing="6" fill="rgba(255,255,255,0.7)">BLOG · NOTES</text></g></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

/** 根据文章信息生成兜底封面，用于图片加载失败或旧数据修复 */
export function coverFromArticle(article = {}) {
  const [from, to] = paletteFor(article.id, article.title)
  return createCover(article.title || article.label || 'BLOG NOTES', from, to)
}

/** 可用的封面地址：新上传的 Data URL、远程图片或 blob；旧的 /uploads 路径已失效 */
export function isUsableCover(src) {
  if (typeof src !== 'string' || !src) return false
  return /^data:image\//.test(src) || /^https?:\/\//i.test(src) || src.startsWith('blob:')
}
