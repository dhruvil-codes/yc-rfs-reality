# YC RFS Reality Check

Which YC companies already sound like your pitch? Search 107 Requests for Startups against 1,846 public company one-liners, then check the evidence yourself.

**Try it:** enter `Air-gapped AI for banks` and choose **Check pitch**. The Winter 2027 request by Brad Flora finds [BayMachines](https://www.ycombinator.com/companies/baymachines), a Spring 2026 company. Its [site](https://baymachines.com/) describes on-prem GPU systems for defense teams. Same deployment constraint, different buyer. A better question for a bank: which specific review keeps an offline pilot from reaching production?

## Run locally

From the project root, with Node 20+ and Python 3:

```sh
node cli.mjs "Air-gapped AI for banks"
node test.mjs
node cli.mjs --export
python -m http.server 8234 --bind 127.0.0.1
```

Open [the explorer](http://127.0.0.1:8234). Typing searches request titles, bylines and matched companies. Enter runs the phrase matcher. No pitches leave your browser. Deploy the root as a static site, no build or keys required. For public URLs and live research, give an MCP-capable agent [the skill](SKILL.md) with the repo and [Context.dev](https://context.dev) connected.

## What the counts mean

[Scorecard CSV](data/scorecard.csv) · [Requests and rules](data/requests.json) · [Company snapshot](data/companies.json)

12 December 2026 snapshot. The nine [YC RFS](https://www.ycombinator.com/rfs) editions span Summer 2024 to Winter 2027. The [YC-OSS mirror](https://github.com/yc-oss/api) supplies eleven batches, including Fall 2024 and Winter 2026 without corresponding request tabs. Winter 2027 has only 29 public entries. This is an independent project, not a YC publication.

Each of 101 scorable requests has a hand-written, case-insensitive phrase rule. The same rule checks your pitch and every public one-liner. Each company counts once per request and can appear in multiple rows. Six empty pitches give no evidence. Six requests about scale, team or strategy are marked NA rather than zero.

50 rules found 0–2 candidates and 13 found 20 or more. These cutoffs are filters, not opportunity rankings. Narrow wording misses synonyms. Broad wording includes adjacent products: a data center operator is not necessarily a supplier. No precision or recall estimate is available.

Earlier, same and later compare batch names, not investment dates or original pitches. Profiles change. The partner field contains first names or “Unspecified” (86 records). Name overlaps can be coincidental and don't establish who invested or why. Hiring flags are from the mirror. Context.dev checks cover selected examples, not the whole portfolio. [Starcloud](https://www.starcloud.com/) previously used the name Lumen Orbit; that alone isn't evidence of a pivot.

## Refresh the research

1. In Context.dev MCP use web_scrape on the YC RFS page with markdown, mainContentOnly and one perform action per edition: “Click Fall 2026”, etc. Check the returned edition heading before extracting each level-three heading and By line. Keep the author as published. Review rules when a request changes.
2. From [YC-OSS metadata](https://yc-oss.github.io/api/meta.json), follow each batch API in chronological order. Keep id, name, batch, url and map one_liner, partners and isHiring to pitch, partner and hiring. Check for duplicate IDs. Don't publish raw profiles.
3. Refresh selected evidence using the skill. For this snapshot, Context.dev company_search checked Starcloud, get_news_search surfaced its [Series A](https://techcrunch.com/2026/03/30/starcloud-raises-170-million-series-ato-build-data-centers-in-space), and web_scrape checked BayMachines. Update the dates, snapshot tests and article links before exporting again.

Related work: [historical archive](https://github.com/hoodaSaurabh/yc-requests-for-startups) and [earlier batch comparison](https://will-ai-m.github.io/microprojects/yc-rfs/dashboard/).
