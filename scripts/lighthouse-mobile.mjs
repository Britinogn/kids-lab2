import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const chrome = process.env.CHROME_PATH || (existsSync(edge) ? edge : undefined)
const origin = 'http://127.0.0.1:3104'
const server = spawn(process.execPath, ['scripts/serve-generated.mjs', '3104'], { stdio: 'ignore' })

try {
  let ready = false
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server.exitCode !== null) throw new Error('Preview server stopped')
    try {
      if ((await fetch(origin)).ok) { ready = true; break }
    } catch { /* Wait for the preview server to start. */ }
    await new Promise(resolve => setTimeout(resolve, 1000))
  }
  if (!ready) throw new Error('Preview server did not start')
  const args = ['node_modules/lighthouse/cli/index.js', origin, '--chrome-flags=--headless', '--only-categories=performance,accessibility,best-practices,seo', '--output=json', '--output-path=.output/lighthouse-mobile.json', '--quiet']
  const run = spawn(process.execPath, args, {
    env: { ...process.env, ...(chrome ? { CHROME_PATH: chrome } : {}) },
    stdio: 'inherit',
  })
  const code = await new Promise(resolve => run.on('exit', resolve))
  if (code !== 0) throw new Error('Lighthouse exited with code ' + code)
  const report = JSON.parse(await readFile('.output/lighthouse-mobile.json', 'utf8'))
  for (const [name, category] of Object.entries(report.categories)) {
    console.log(name + ': ' + Math.round(category.score * 100))
  }
} finally {
  server.kill()
}
