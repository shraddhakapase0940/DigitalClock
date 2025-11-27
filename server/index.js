const express = require('express')
const path = require('path')
const cors = require('cors')

const app = express()
app.use(cors())

// Example API route
const tzList = [
  'Local',
  'UTC',
  'America/Los_Angeles',
  'America/New_York',
  'Europe/London',
  'Europe/Berlin',
  'Asia/Tokyo',
  'Asia/Kolkata',
  'Australia/Sydney'
]

function getTimeForTZ(tz) {
  const now = new Date()

  if (!tz || tz === 'Local') {
    const hh = String(now.getHours()).padStart(2, '0')
    const mm = String(now.getMinutes()).padStart(2, '0')
    const ss = String(now.getSeconds()).padStart(2, '0')
    return { time: `${hh}:${mm}:${ss}`, iso: now.toISOString(), tz: 'Local' }
  }

  try {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: tz,
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
    const parts = fmt.formatToParts(now)
    const hour = parts.find(p => p.type === 'hour')?.value || '00'
    const minute = parts.find(p => p.type === 'minute')?.value || '00'
    const second = parts.find(p => p.type === 'second')?.value || '00'
    return { time: `${hour}:${minute}:${second}`, iso: now.toISOString(), tz }
  } catch (e) {
    // invalid timezone - fallback
    const hh = String(now.getHours()).padStart(2, '0')
    const mm = String(now.getMinutes()).padStart(2, '0')
    const ss = String(now.getSeconds()).padStart(2, '0')
    return { time: `${hh}:${mm}:${ss}`, iso: now.toISOString(), tz: 'Local' }
  }
}

app.get('/api/time', (req, res) => {
  const tz = req.query.tz
  res.json(getTimeForTZ(tz))
})

app.get('/api/timezones', (req, res) => {
  res.json({ timezones: tzList })
})

// In production serve the client build
if (process.env.NODE_ENV === 'production') {
  const clientDir = path.join(__dirname, '..', 'client', 'dist')
  app.use(express.static(clientDir))
  app.get('*', (req, res) => res.sendFile(path.join(clientDir, 'index.html')))
}

const PORT = process.env.PORT || 4000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
