import {score,audit} from './match.mjs'

const $ = selector => document.querySelector(selector)
const input = $('#query'), edition = $('#edition'), range = $('#range')
const list = $('#list'), output = $('output')
const notes = {
  BayMachines: ['Offers local GPU deployment and support.', 'https://baymachines.com/'],
  Starcloud: ['Formerly Lumen Orbit. TechCrunch reported a $170M Series A in March 2026.', 'https://techcrunch.com/2026/03/30/starcloud-raises-170-million-series-ato-build-data-centers-in-space']
}

function add(parent, tag, value = '', cls = '') {
  const node = document.createElement(tag)
  node.textContent = value
  node.className = cls
  parent.append(node)
  return node
}

function expand(parent, r) {
  const body = add(parent,'article')
  if (!r.rule) return add(body,'p','Not scored: the pitch alone cannot establish this claim.')
  add(body,'small',`Phrase rule: ${r.rule}`)
  if (!r.matches.length) return add(body,'p','No matching phrase. Check other wording before drawing conclusions.')
  add(body,'p',`${r.matches.filter(c=>c.overlap).length} author / partner first-name overlaps`)
  const ul = add(body,'ul')
  for (const c of r.matches) {
    const li = add(ul,'li')
    add(li,'a',c.name).href = c.url
    add(li,'small',` · ${c.batch} (${c.when}) · ${c.partner}${c.overlap?' (name overlap)':''}${c.hiring?' · Hiring':''}`)
    const pos = c.pitch.indexOf(c.evidence)
    const line = add(li,'div',c.pitch.slice(0,pos))
    add(line,'mark',c.evidence)
    line.append(c.pitch.slice(pos+c.evidence.length))
    const note = Object.hasOwn(notes,c.name) && notes[c.name]
    if (note) add(li,'a',note[0]).href = note[1]
  }
}

function start(rows) {
  const max = Math.max(...rows.map(r=>r.matches.length))
  for (const batch of new Set(rows.map(r=>r.batch))) add(edition,'option',batch)
  let checking = false
  function render() {
    const q = input.value.trim().toLowerCase()
    const base = checking ? audit(rows,q) : rows.filter(r=>[r.title,r.author,...r.matches.map(c=>c.name)].some(s=>s.toLowerCase().includes(q)))
    const visible = base.filter(r=>{
      if (edition.value && edition.value!==r.batch) return false
      const n = r.matches.length
      return [true,r.rule && n<=2,n>=20,r.matches.some(c=>c.overlap),!r.rule][range.selectedIndex]
    })
    output.textContent = `${checking?'Pitch matches':'Requests'}: ${visible.length} / ${rows.length}`
    list.replaceChildren()
    if (!visible.length) add(list,'p','No results. Try another phrase or reset the filters.')
    for (const r of visible) {
      const row = add(list,'details')
      const head = add(row,'summary')
      const name = add(head,'span',r.title,'name')
      add(name,'small',`${r.batch} · ${r.author}`)
      const bar = add(head,'span','','bar')
      const counts = ['Earlier','Same','Later'].map(when=>{
        const n = r.matches.filter(c=>c.when===when).length
        add(bar,'i','',when.toLowerCase()).style.width = `${100*n/max}%`
        return `${when}: ${n}`
      })
      bar.title = counts.join(' · ')
      add(head,'span',r.rule?r.matches.length:'N/A','count')
      row.ontoggle = ()=>{
        if (row.open && !row.querySelector('article')) {
          if (r.rule) add(row,'small',bar.title)
          expand(row,r)
        }
      }
    }
  }
  input.oninput = ()=>{checking=false; render()}
  edition.onchange = range.onchange = render
  $('form').onsubmit = e=>{e.preventDefault(); checking=!!input.value.trim(); render()}
  $('form').onreset = ()=>{checking=false; queueMicrotask(render)}
  render()
}

try {
  start(score(...await Promise.all(['requests','companies'].map(async name=>
    (await fetch(`data/${name}.json`)).json()))))
} catch {
  output.textContent = 'Could not load the snapshot. Serve the project over HTTP and reload.'
}
