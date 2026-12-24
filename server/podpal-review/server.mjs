// Swaps an App Review code for the Gemini key kept on this server. See README.md.
import { createServer } from 'node:http'
import { scryptSync, timingSafeEqual } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

const PATH = process.env.REVIEW_PATH ?? '/podpal/review'
const PORT = Number(process.env.PORT ?? 8791)
const MAX_BODY = 1024
const MAX_FAILURES = 10
const WINDOW_MS = 15 * 60 * 1000

const configPath =
  process.env.CONFIG ?? join(process.env.CREDENTIALS_DIRECTORY ?? '', 'config.json')
const config = JSON.parse(readFileSync(configPath, 'utf8'))
const salt = Buffer.from(config.salt, 'hex')
const hash = Buffer.from(config.hash, 'hex')

const failures = new Map()

function recentFailures(ip) {
  const recent = (failures.get(ip) ?? []).filter((time) => Date.now() - time < WINDOW_MS)
  if (recent.length) failures.set(ip, recent)
  else failures.delete(ip)
  return recent.length
}

setInterval(() => [...failures.keys()].forEach(recentFailures), WINDOW_MS).unref()

function matches(code) {
  const clean = code.toUpperCase().replace(/[^A-Z0-9]/g, '')
  return timingSafeEqual(scryptSync(clean, salt, hash.length), hash)
}

async function readCode(req) {
  let body = ''
  for await (const chunk of req) {
    body += chunk
    if (body.length > MAX_BODY) return null
  }
  try {
    const { code } = JSON.parse(body)
    return typeof code === 'string' ? code : null
  } catch {
    return null
  }
}

/** Returns the status and JSON to reply with. */
async function answer(req) {
  if (req.url !== PATH) return [404, { error: 'not found' }]
  if (req.method !== 'POST') return [405, { error: 'not allowed' }]

  const ip = req.headers['x-client-ip'] ?? 'local'
  const log = (result) => console.log(`${result} from ${ip}`)
  if (Date.now() > Date.parse(config.expires)) {
    log('expired')
    return [410, { error: 'expired' }]
  }
  if (recentFailures(ip) >= MAX_FAILURES) {
    log('blocked')
    return [429, { error: 'too many tries' }]
  }
  const code = await readCode(req)
  if (code === null) return [400, { error: 'bad request' }]
  if (!matches(code)) {
    failures.set(ip, [...(failures.get(ip) ?? []), Date.now()])
    log('wrong code')
    return [403, { error: 'wrong code' }]
  }
  log('key sent')
  return [200, { key: config.key }]
}

createServer(async (req, res) => {
  const [status, body] = await answer(req).catch(() => [400, { error: 'bad request' }])
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(body))
}).listen(PORT, '127.0.0.1', () => console.log(`listening on ${PORT}`))
