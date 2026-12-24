#!/usr/bin/env node
// Turns App Review access on and off. Run as root on the server. See README.md.
import { randomBytes, randomInt, scryptSync } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'
import { createInterface } from 'node:readline'
import { Writable } from 'node:stream'

const APPS = {
  podpal: { name: 'PodPal', prefix: 'PODPAL' },
  recalltutor: { name: 'Recall Tutor', prefix: 'RECALL' },
}
const APP = process.env.APP ?? 'podpal'
const { name, prefix } = APPS[APP]
const DIR = process.env.CONFIG_DIR ?? `/etc/${APP}-review`
const SERVICE = `${APP}-review.service`
const DAYS = 30
// No 0, 1, I, L, O or U, which are easy to misread.
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTVWXYZ'

function systemctl(...args) {
  if (!process.env.CONFIG_DIR) execFileSync('systemctl', args, { stdio: ['ignore', 'ignore', 'inherit'] })
}

/** Reads a line without showing it. */
function askHidden(question) {
  process.stdout.write(question)
  const output = new Writable({ write: (chunk, encoding, done) => done() })
  const reader = createInterface({ input: process.stdin, output, terminal: process.stdin.isTTY })
  return new Promise((resolve) => {
    reader.once('line', (line) => {
      reader.close()
      process.stdout.write('\n')
      resolve(line.trim())
    })
  })
}

async function on() {
  const key = await askHidden('Paste the Gemini key made for App Review (it stays hidden), then press Return: ')
  if (!/^[\w.-]{20,200}$/.test(key)) {
    console.error('That doesn’t look like a Gemini key. Nothing was changed.')
    process.exit(1)
  }
  const code = prefix + Array.from({ length: 20 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('')
  const salt = randomBytes(16)
  const expires = new Date(Date.now() + DAYS * 24 * 60 * 60 * 1000).toISOString()
  mkdirSync(DIR, { recursive: true, mode: 0o700 })
  const config = { key, salt: salt.toString('hex'), hash: scryptSync(code, salt, 32).toString('hex'), expires }
  writeFileSync(join(DIR, 'config.json'), JSON.stringify(config), { mode: 0o600 })
  systemctl('enable', SERVICE)
  systemctl('restart', SERVICE)
  console.log(`
App Review access is on until ${expires.slice(0, 10)}.
Review code: ${prefix}-${code.slice(prefix.length).match(/.{5}/g).join('-')}

The code isn’t saved anywhere. Try it in ${name}, then put it in the App Review notes.`)
}

function off() {
  systemctl('disable', '--now', SERVICE)
  rmSync(join(DIR, 'config.json'), { force: true })
  console.log('App Review access is off and the key is removed from this server. Delete the key in Google AI Studio too.')
}

const commands = { on, off }
const command = commands[process.argv[2]]
if (!command) {
  console.error(`Usage: ${APP}-review on | off`)
  process.exit(1)
}
await command()
