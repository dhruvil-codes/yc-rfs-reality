const periods = ['Winter','Spring','Summer','Fall']
function time(batch) {
  const [season, year] = batch.split(' ')
  return Number(year)*4 + periods.indexOf(season)
}

export function score(requests, companies) {
  return requests.map(r => {
    const pattern = r.rule && new RegExp(`\\b(?:${r.rule})\\b`, 'i')
    const matches = []
    for (const company of companies) {
      const evidence = pattern?.exec(company.pitch)?.[0]
      if (!evidence) continue
      const delta = time(company.batch) - time(r.batch)
      const when = delta < 0 ? 'Earlier' : delta ? 'Later' : 'Same'
      const overlap = r.author.split(' and ').some(name => name.split(' ')[0] === company.partner)
      matches.push({...company, evidence, when, overlap})
    }
    return {...r, pattern, matches}
  })
}

export function audit(rows, pitch) {
  return rows.filter(r => r.pattern?.test(pitch))
    .sort((a,b) => b.pattern.exec(pitch)[0].length - a.pattern.exec(pitch)[0].length)
}
