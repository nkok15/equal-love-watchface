import { LocalStorage } from '@zos/storage'
import { writeFileSync, readFileSync, statSync, renameSync, rmSync } from '@zos/fs'
import { bufferToString } from '@zos/utils'

let lsInstance = null

function getLs() {
  if (!lsInstance) lsInstance = new LocalStorage()
  return lsInstance
}

function toDataPath(keyOrPath) {
  const raw = String(keyOrPath)
  if (raw.indexOf('data://') === 0) return raw
  return `data://${raw.replace(/[^a-zA-Z0-9._-]/g, '_')}.json`
}

function lsRead(key) {
  const raw = getLs().getItem(key)
  if (raw === undefined || raw === null) return undefined
  return typeof raw === 'string' ? JSON.parse(raw) : raw
}

function lsWrite(key, value) {
  getLs().setItem(key, JSON.stringify(value))
}

function fsRead(key) {
  const filePath = toDataPath(key)
  if (!statSync({ path: filePath })) return undefined
  const raw = readFileSync({ path: filePath, options: { encoding: 'utf8' } })
  if (raw === undefined || raw === null) return undefined
  const text = typeof raw === 'string' ? raw : bufferToString(raw)
  return JSON.parse(text)
}

function fsWrite(key, value) {
  const filePath = toDataPath(key)
  const tmpPath = `${filePath}.tmp`
  writeFileSync({ path: tmpPath, data: JSON.stringify(value), options: { encoding: 'utf8' } })
  let rc = renameSync({ oldPath: tmpPath, newPath: filePath })
  if (rc !== 0) {
    try { rmSync({ path: filePath }) } catch (_e) {}
    rc = renameSync({ oldPath: tmpPath, newPath: filePath })
  }
  if (rc !== 0) throw new Error(`renameSync rc=${rc}`)
}

export function get(key, defaultValue = null) {
  try {
    const v = lsRead(key)
    if (v !== undefined) return v
  } catch (_e) {}
  try {
    const v = fsRead(key)
    if (v !== undefined) return v
  } catch (_e) {}
  return defaultValue
}

export function set(key, value) {
  try {
    lsWrite(key, value)
    return { ok: true, backend: 'ls' }
  } catch (_e) {}
  try {
    fsWrite(key, value)
    return { ok: true, backend: 'fs' }
  } catch (err) {
    return { ok: false, backend: 'none', error: String(err) }
  }
}
