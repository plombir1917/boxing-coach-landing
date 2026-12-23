// Проверка готовой сборки: node deploy/check.mjs <папка> <адрес сайта>
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
const [dir, site] = process.argv.slice(2)
const bad = []
const ok = (c, m) => { if (!c) bad.push(m) }
const read = f => readFileSync(join(dir, f), 'utf8')
const one = (h, re) => [...h.matchAll(re)].map(m => m[1])
const pages = { '/': 'index.html', '/privacy': 'privacy.html' }
for (const [path, file] of Object.entries(pages)) {
  if (!existsSync(join(dir, file))) { bad.push('нет ' + file); continue }
  const h = read(file)
  const title = one(h, /<title>([^<]*)<\/title>/g), desc = one(h, /<meta name="description" content="([^"]*)"/g)
  ok(title.length === 1 && title[0].length <= 70, `${path}: title ${title.length} шт., ${title[0]?.length} зн.`)
  ok(desc.length === 1 && desc[0].length <= 170, `${path}: description ${desc.length} шт., ${desc[0]?.length} зн.`)
  ok(one(h, /(<h1)/g).length === 1, path + ': нужен ровно один h1')
  ok(one(h, /rel="canonical" href="([^"]*)"/g).join() === site + path, path + ': canonical не тот')
  ok(!h.includes('vercel.app'), path + ': остался адрес vercel.app')
  const robots = one(h, /<meta name="robots" content="([^"]*)"/g).join()
  ok(path === '/' ? robots.startsWith('index') : robots.startsWith('noindex'), path + ': robots = ' + robots)
  const refs = [...one(h, /(?:src|href)="(\/[^"#?]*)/g), ...one(h, /(?:srcset|imagesrcset)="([^"]*)"/g).flatMap(s => s.split(',').map(x => x.trim().split(/[ ?]/)[0]))]
  for (const r of new Set(refs)) ok(existsSync(join(dir, r)) || existsSync(join(dir, r + ".html")), `${path}: нет файла ${r}`)
  for (const j of one(h, /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) { try { JSON.parse(j) } catch { bad.push(path + ': разметка не читается') } }
}
const home = read('index.html')
ok(home.includes('application/ld+json'), 'нет разметки schema.org')
const text = home.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ')
ok(!/школ\S* *№? *50/i.test(text), 'на странице упомянута школа № 50')
ok(read('sitemap.xml').includes(`<loc>${site}/</loc>`), 'sitemap: не тот адрес')
ok(read('robots.txt').includes(`Sitemap: ${site}/sitemap.xml`), 'robots.txt: не тот адрес')
ok(readdirSync(dir).includes('404.html'), 'нет 404.html')
if (bad.length) { console.error(bad.map(b => '✗ ' + b).join('\n')); process.exit(1) }
console.log('сборка в порядке: ' + site)
