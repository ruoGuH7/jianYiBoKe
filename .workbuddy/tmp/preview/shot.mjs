import { spawn } from 'node:child_process'
import fs from 'node:fs'
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9334
const url = process.argv[2]
const out = process.argv[3]
const theme = process.argv[4] || 'dark'
const chrome = spawn(CHROME, ['--headless=new','--disable-gpu','--hide-scrollbars',`--remote-debugging-port=${PORT}`,'--user-data-dir=D:/vue/blog/.workbuddy/tmp/preview/prof','--window-size=1440,1100','about:blank'], { stdio: 'ignore' })
const sleep = ms => new Promise(r => setTimeout(r, ms))
let targets
for (let i = 0; i < 40; i++) { try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); if (targets.length) break } catch {} await sleep(300) }
const t = targets.find(x => x.type === 'page')
const ws = new WebSocket(t.webSocketDebuggerUrl)
let id = 0; const pending = new Map(); const logs = []
const send = (method, params = {}) => new Promise(res => { const mid = ++id; pending.set(mid, res); ws.send(JSON.stringify({ id: mid, method, params })) })
ws.onmessage = e => { const m = JSON.parse(e.data)
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id) }
  if (m.method === 'Runtime.consoleAPICalled') logs.push('console:' + m.params.args.map(a => a.value ?? a.description).join(' '))
  if (m.method === 'Runtime.exceptionThrown') logs.push('error:' + JSON.stringify(m.params.exceptionDetails.text))
}
await new Promise(r => ws.onopen = r)
await send('Page.enable'); await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1100, deviceScaleFactor: 1, mobile: false })
await send('Page.navigate', { url })
await sleep(1200)
await send('Runtime.evaluate', { expression: `localStorage.setItem('preferred-theme','${theme}')` })
await send('Page.reload')
await sleep(3500)
const shot = await send('Page.captureScreenshot', { format: 'png' })
fs.writeFileSync(out, Buffer.from(shot.data, 'base64'))
console.log('saved', out, fs.statSync(out).size, logs.slice(0, 5).join(' | '))
ws.close(); chrome.kill()
