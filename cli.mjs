import {readFileSync, writeFileSync} from 'node:fs'
import {audit, score} from './match.mjs'

const file = name => new URL(`./data/${name}`, import.meta.url)
const load = name => JSON.parse(readFileSync(file(name)))
const rows = score(load('requests.json'), load('companies.json'))
const pitch = process.argv.slice(2).join(' ').trim()

if (pitch === '--export') {
  const csv = [['edition','request','author','total','earlier','same','later','partner_name_overlaps']]
  for (const r of rows) {
    const counts = ['Earlier','Same','Later'].map(w=>r.matches.filter(c=>c.when===w).length)
    csv.push([r.batch,r.title,r.author,...(r.rule ? [r.matches.length,...counts,r.matches.filter(c=>c.overlap).length] : Array(5).fill('NA'))])
  }
  writeFileSync(file('scorecard.csv'), csv.map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\n')+'\n')
} else if (!pitch || /^https?:/i.test(pitch)) {
  console.error('Usage: node cli.mjs "one-line pitch" | --export. For URLs use SKILL.md with Context.dev.')
  process.exitCode = 2
} else {
  const hits = audit(rows,pitch)
  if (!hits.length) console.log('No phrase match. Try the buyer, workflow or technology. This does not imply an empty market.')
  for (const r of hits) {
    console.log(`\n${r.title} · ${r.batch} · ${r.author} · ${r.matches.length} candidates`)
    for (const c of r.matches) console.log(`${c.when} · ${c.batch} · ${c.name}: ${c.pitch} [${c.evidence}] ${c.url}`)
    if (r.matches.length<=2) console.log('Sparse signal. Check synonyms and interview buyers before changing direction.')
  }
}
