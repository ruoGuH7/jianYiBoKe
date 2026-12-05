/**
 * 纯前端图片“上传”。
 *
 * 没有服务端，图片在浏览器里压缩后转成 Data URL，
 * 随文章一起存进 localStorage，因此刷新页面后仍可正常显示。
 */

const MAX_CHARS = 600000 // 约相当于 450KB 的 base64，给 localStorage 留出余量

function readAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('读取图片失败'))
    reader.readAsDataURL(file)
  })
}

function draw(dataUrl, maxSide, quality) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(img.width * scale))
      canvas.height = Math.max(1, Math.round(img.height * scale))
      const ctx = canvas.getContext('2d')
      // JPEG 不支持透明，先铺白底，避免透明区域变黑
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      resolve(canvas.toDataURL('image/jpeg', quality))
    }
    img.onerror = () => reject(new Error('图片解析失败'))
    img.src = dataUrl
  })
}

async function compress(file) {
  const original = await readAsDataUrl(file)
  const levels = [
    [1280, 0.82],
    [1024, 0.72],
    [860, 0.6],
    [640, 0.5]
  ]
  let result = original
  for (const [maxSide, quality] of levels) {
    result = await draw(original, maxSide, quality)
    if (result.length <= MAX_CHARS) return result
  }
  return result
}

/** 返回与旧后端上传接口一致的 { code, message, data: { url } } 结构 */
export async function uploadImage(file) {
  if (!file || !file.type.startsWith('image/')) {
    return { code: 500, message: '只能上传图片文件', data: null }
  }
  if (file.size > 5 * 1024 * 1024) {
    return { code: 500, message: '图片大小不能超过 5MB', data: null }
  }
  try {
    const url = await compress(file)
    return { code: 200, message: 'success', data: { url } }
  } catch (e) {
    return { code: 500, message: e.message || '图片处理失败', data: null }
  }
}
