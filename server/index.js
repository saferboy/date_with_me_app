import express from 'express'
import cors from 'cors'
import { UAParser } from 'ua-parser-js'
import db from './db.js'
import 'dotenv/config'

const app = express()
app.use(cors())
app.use(express.json())

const TOKEN = process.env.TELEGRAM_TOKEN
const CHAT_ID = process.env.TELEGRAM_CHAT_ID

function cleanIp(raw) {
  if (!raw) return 'Noma\'lum'
  const ip = raw.split(',')[0].trim()
  return ip.replace(/^::ffff:/, '')
}

async function getLocation(ip) {
  const isLocal = ip === '::1' || ip === '127.0.0.1' || ip.startsWith('192.168.') || ip.startsWith('10.')
  if (isLocal) return '📍 Lokal (test muhiti)'

  try {
    const res = await fetch(`http://ip-api.com/json/${ip}?fields=country,regionName,city,isp&lang=en`)
    const data = await res.json()
    if (data.country) {
      return `📍 ${data.country}, ${data.city} (${data.isp})`
    }
  } catch {}
  return `📍 ${ip}`
}

function parseDevice(uaString) {
  if (!uaString) return 'Noma\'lum'
  const parser = new UAParser(uaString)
  const browser = parser.getBrowser()
  const os = parser.getOS()
  const device = parser.getDevice()

  const deviceType = device.type
    ? `${device.vendor || ''} ${device.model || ''}`.trim()
    : 'Kompyuter'

  const browserInfo = `${browser.name || ''} ${browser.major || ''}`.trim()
  const osInfo = `${os.name || ''} ${os.version || ''}`.trim()

  return `${deviceType} • ${osInfo} • ${browserInfo}`
}

app.post('/api/submit', async (req, res) => {
  try {
    const { date, time, foods, clientInfo = {} } = req.body
    const rawIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress
    const ip = cleanIp(rawIp)
    const userAgent = req.headers['user-agent'] || ''
    const now = new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Tashkent' })

    db.prepare(`
      INSERT INTO submissions (date, time, foods, ip, user_agent)
      VALUES (?, ?, ?, ?, ?)
    `).run(date, time, JSON.stringify(foods), ip, userAgent)

    const foodList = Array.isArray(foods)
      ? foods.map(f => `${f.emoji} ${f.label}`).join(', ')
      : foods

    const location = await getLocation(ip)
    const device = parseDevice(userAgent)

    const lines = [
      '🌸 <b>Yangi uchrashuvga rozi bo\'ldi!</b>',
      '',
      `📅 <b>Sana:</b> ${date}`,
      `🕐 <b>Vaqt:</b> ${time}`,
      `🍽 <b>Taom:</b> ${foodList}`,
      '',
      '─────────────────',
      `🕒 <b>Yuborildi:</b> ${now}`,
      location,
      `📱 <b>Qurilma:</b> ${device}`,
    ]

    if (clientInfo.screen)   lines.push(`🖥 <b>Ekran:</b> ${clientInfo.screen}`)
    if (clientInfo.language) lines.push(`🌐 <b>Til:</b> ${clientInfo.language}`)
    if (clientInfo.timezone) lines.push(`🕰 <b>Vaqt zonasi:</b> ${clientInfo.timezone}`)
    if (clientInfo.network && clientInfo.network !== 'Noma\'lum')
                             lines.push(`📶 <b>Tarmoq:</b> ${clientInfo.network.toUpperCase()}`)
    if (clientInfo.ram && clientInfo.ram !== 'Noma\'lum')
                             lines.push(`💾 <b>RAM:</b> ${clientInfo.ram}`)
    if (clientInfo.cpu && clientInfo.cpu !== 'Noma\'lum')
                             lines.push(`⚙️ <b>CPU:</b> ${clientInfo.cpu}`)
    if (clientInfo.battery)  lines.push(`🔋 <b>Batareya:</b> ${clientInfo.battery}`)

    await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text: lines.join('\n'), parse_mode: 'HTML' }),
    })

    res.json({ ok: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ ok: false, error: err.message })
  }
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Server ishga tushdi: http://localhost:${PORT}`))
