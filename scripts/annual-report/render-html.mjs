// Bespoke 16-Page Editorial & Print HTML Renderer for the 2026 DSH Ecosystem Annual Report (v4)
// Design Philosophy:
//   - Every single page has its own content-born spatial composition (no cookie-cutter 3-box strips)
//   - Strict Unified Tokens: 5 font sizes (1rem=16px pure) · 4 line heights · 3 font weights · 4 WCAG-verified opacities
//   - Authentic v1 Palette: Pure white paper + restrained cool-slate tonal bands + crisp hairlines + electric blue/teal/amber/crimson accents

// Minimalist overlapping dual-series timeline for the formal front cover (unified 2026-06-10..2026-12-31 axis)
function buildCoverPulseSvg(weeklyCommits, dailyCreations) {
  const weeks = (weeklyCommits || []).filter((w) => w && w.week_start)
  const pts = (dailyCreations || []).filter((d) => d && d.date)
  const W = 820
  const H = 228
  const padT = 22
  const padB = 30
  const chartH = H - padT - padB
  const baseY = padT + chartH

  const tStart = Date.parse('2026-06-10T00:00:00Z')
  const tLaunch = Date.parse('2026-08-13T00:00:00Z')
  const tEnd = Date.parse('2026-12-31T00:00:00Z')
  const tSpan = Math.max(tEnd - tStart, 1)
  const xOfMs = (ms) => {
    const clamped = Math.max(tStart, Math.min(tEnd, ms))
    return ((clamped - tStart) / tSpan) * W
  }
  const launchX = xOfMs(tLaunch)

  const maxWeek = Math.max(...weeks.map((w) => w.total), 3700)
  const weekCoords = weeks.map((w, idx) => {
    const ms = idx === weeks.length - 1
      ? tEnd
      : Date.parse(`${w.week_start}T00:00:00Z`) + 3 * 86400 * 1000
    const x = idx === 0 ? 0 : xOfMs(ms)
    const y = padT + chartH - (w.total / maxWeek) * (chartH * 0.86)
    return { x, y }
  })
  const weekLine = weekCoords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ')
  const weekArea = weekCoords.length
    ? `${weekLine} L${weekCoords[weekCoords.length - 1].x.toFixed(1)},${baseY.toFixed(1)} L${weekCoords[0].x.toFixed(1)},${baseY.toFixed(1)} Z`
    : ''

  const maxDaily = Math.max(...pts.map((d) => d.count), 1600)
  const ecoCoords = pts.map((d) => {
    const x = xOfMs(Date.parse(`${d.date}T00:00:00Z`))
    const y = padT + chartH - (d.count / maxDaily) * (chartH * 0.92)
    return { x, y }
  })
  const ecoLine = ecoCoords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ')
  const ecoArea = ecoCoords.length
    ? `${ecoLine} L${ecoCoords[ecoCoords.length - 1].x.toFixed(1)},${baseY.toFixed(1)} L${ecoCoords[0].x.toFixed(1)},${baseY.toFixed(1)} Z`
    : ''

  const peakWeekPt = weekCoords.reduce((best, c) => (c.y < best.y ? c : best), weekCoords[0] || { x: 180, y: padT + 20 })
  const peakEcoPt = ecoCoords.reduce((best, c) => (c.y < best.y ? c : best), ecoCoords[0] || { x: launchX + 6, y: padT + 8 })
  const endEcoPt = ecoCoords[ecoCoords.length - 1] || { x: W, y: baseY - 24 }

  return `<svg class="cover-pulse-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="2026 年 6 月至 12 月官方周提交与社区每日新增插件重叠时间轴">
    <defs>
      <linearGradient id="cpEcoArt" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2563EB" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="#2563EB" stop-opacity="0.00"/>
      </linearGradient>
      <linearGradient id="cpPreArt" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0F172A" stop-opacity="0.08"/>
        <stop offset="100%" stop-color="#0F172A" stop-opacity="0.00"/>
      </linearGradient>
    </defs>

    <line x1="0" y1="${(padT + chartH * 0.33).toFixed(1)}" x2="${W}" y2="${(padT + chartH * 0.33).toFixed(1)}" stroke="rgba(15,23,42,0.05)" stroke-width="0.75"/>
    <line x1="0" y1="${(padT + chartH * 0.66).toFixed(1)}" x2="${W}" y2="${(padT + chartH * 0.66).toFixed(1)}" stroke="rgba(15,23,42,0.05)" stroke-width="0.75"/>
    <line x1="0" y1="${baseY}" x2="${W}" y2="${baseY}" stroke="rgba(15,23,42,0.18)" stroke-width="1"/>
    <line x1="${launchX.toFixed(1)}" y1="10" x2="${launchX.toFixed(1)}" y2="${baseY}" stroke="rgba(15,23,42,0.18)" stroke-width="0.9" stroke-dasharray="2.5 3.5"/>

    <path d="${weekArea}" fill="url(#cpPreArt)"/>
    <path d="${weekLine}" fill="none" stroke="rgba(15,23,42,0.46)" stroke-width="1.5" stroke-linejoin="round"/>

    <path d="${ecoArea}" fill="url(#cpEcoArt)"/>
    <path d="${ecoLine}" fill="none" stroke="#2563EB" stroke-width="1.85" stroke-linejoin="round"/>

    <circle cx="${peakWeekPt.x.toFixed(1)}" cy="${peakWeekPt.y.toFixed(1)}" r="2.8" fill="rgba(15,23,42,0.68)"/>
    <circle cx="${peakEcoPt.x.toFixed(1)}" cy="${peakEcoPt.y.toFixed(1)}" r="3.4" fill="#2563EB"/>
    <circle cx="${endEcoPt.x.toFixed(1)}" cy="${endEcoPt.y.toFixed(1)}" r="3.0" fill="#2563EB"/>

    <text x="0" y="${H - 7}" font-family="Noto Sans SC, sans-serif" font-size="9.5" font-weight="600" fill="rgba(15,23,42,0.54)">2026.06.10</text>
    <text x="${launchX.toFixed(1)}" y="${H - 7}" text-anchor="middle" font-family="Noto Sans SC, sans-serif" font-size="9.5" font-weight="600" fill="rgba(15,23,42,0.78)">2026.08.13 · 公开首发</text>
    <text x="${W}" y="${H - 7}" text-anchor="end" font-family="Noto Sans SC, sans-serif" font-size="9.5" font-weight="600" fill="rgba(15,23,42,0.54)">2026.12.31</text>
  </svg>`
}

export function renderAnnualReportHtml(ctx) {
  const {
    m,
    slate,
    chartDataUris,
    dshIconUri,
    dshLogoCleanUri,
    dshMarketProUri,
    dshWelcomeUri,
    repoLogoUri,
    builderLogoUri,
    miniRadarSvg,
    executiveFindings,
    derived,
    fmt,
    fmtWan,
    fmtM,
    esc,
    ghUrl,
    marketUrl,
  } = ctx

  const h = m.headline
  const oh = m.official_host
  const gt = m.growth_timeline
  const bc = m.builders_and_cohorts
  const cu = m.culture_and_unexpected
  const aa = m.attention_vs_adoption
  const ns = aa.npm_antigaming_summary
  const ec = m.engineering_and_compatibility
  const headShort = m.reproducibility.repo_head_sha.slice(0, 8)

  const {
    mExclMap,
    lExclMap,
    hExclMap,
    augCohort,
    sepCohort,
    octCohort,
    novCohort,
    decCohort,
    totalRemovedPct,
    top3CatPct,
    rel021,
    rel021Lift,
    diagMap,
    mitLic,
    noneLic,
    jstsPct,
    sepAugDiff,
    lt24hPct,
    zeroStarPct,
    fallbackSharePct,
    snapCount,
    wCtx,
    wRouter,
    wUsage,
    liveAuditedCount,
    disqualifiedCount,
    recusedCount,
    deskShellCnt,
    nestedMktCnt,
    topicSpamCnt,
    friLiftPct,
  } = derived

  const top10Award = slate.awards.find((a) => a.id === '01_top10_overall')
  const techAwards = slate.awards.filter((a) => ['02_best_architecture', '03_best_ui_ux', '04_best_workflow_automation', '05_best_multimodal_connect'].includes(a.id))
  const discoveryAwards = slate.awards.filter((a) => ['06_best_rising_star', '07_best_hidden_infra', '08_best_evergreen', '09_best_creativity_culture', '10_best_zh_community'].includes(a.id))
  const crossFormAward = slate.awards.find((a) => a.id === '11_best_cross_form_ecosystem')
  const bridgeAward = slate.awards.find((a) => a.id === '12_best_cross_ecosystem_bridge')
  const builderAward = slate.awards.find((a) => a.id === '13_best_builders_orgs')

  const top10Winners = top10Award.winners
  const top10AvgScore = (top10Winners.reduce((a, b) => a + b.scores.total_100, 0) / top10Winners.length).toFixed(2)
  const top10CatCount = new Set(top10Winners.map((w) => w.category_zh)).size
  const top10TotalStars = top10Winners.reduce((a, b) => a + b.stars, 0)
  const top10TotalDl = top10Winners.reduce((a, b) => a + b.weekly_dl, 0)
  const top10MinMirror = Math.min(...top10Winners.map((w) => w.mirror_share_pct)).toFixed(1)
  const top10MaxMirror = Math.max(...top10Winners.map((w) => w.mirror_share_pct)).toFixed(1)
  const top10MaxAdopt = top10Winners.reduce((a, b) => (b.scores.adoption_25 > a.scores.adoption_25 ? b : a))
  const top10MaxCons = top10Winners.reduce((a, b) => (b.scores.consensus_20 > a.scores.consensus_20 ? b : a))
  const top10EngFullCount = top10Winners.filter((x) => x.scores.engineering_20 >= 20).length
  const top10AvgLife = Math.round(top10Winners.reduce((a, b) => a + b.lifespan_days, 0) / top10Winners.length)
  const octNovTotal = (octCohort?.total || 0) + (novCohort?.total || 0)
  const readmeVerifiedPct = ((ec.installability.by_verification_status['readme-verified'] / h.verified_catalog_repos) * 100).toFixed(1)
  const noiseRemovedTotal = ns.raw_table_total_downloads - ns.clean_effective_weekly_downloads

  const coverPulseSvg = buildCoverPulseSvg(oh.commits_summary.weekly_commit_activity, gt.daily_creations)
  const xLogoSvg = '<svg class="x-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'

  const renderScoreStrip = (sc) =>
    `<div class="score-strip"><span>采 ${sc.adoption_25}</span><span>共 ${sc.consensus_20}</span><span>工 ${sc.engineering_20}</span><span>维 ${sc.maintenance_15}</span><span>文 ${sc.docs_5}</span><span>评 ${sc.innovation_15}</span></div>`

  // Page 11: Full-Width Stately Podium Rows (#01 - #03)
  const renderPodiumRow = (it, idx) => `
    <article class="podium-row">
      <div class="pr-rank-col">
        <span class="gc-rank podium">${String(idx + 1).padStart(2, '0')}</span>
        <span class="logo-plate lg"><img class="pr-logo" src="${repoLogoUri(it.full_name)}" alt="${esc(it.full_name)}"/></span>
      </div>
      <div class="pr-main">
        <div class="pr-head">
          <div class="pr-repo">${esc(it.full_name)}</div>
          <div class="pr-meta"><span class="gc-cat">${esc(it.category_zh)}</span> · 维护 ${it.lifespan_days} 天 · ${fmt(it.stars)}★ · 净周下载 ${fmt(it.weekly_dl)} · 镜像 ${it.mirror_share_pct}%</div>
        </div>
        <p class="pr-citation">${esc(it.citation)}</p>
        ${renderScoreStrip(it.scores)}
        <div class="pr-foot">
          <span class="pr-evidence">${esc(it.evidence)}</span>
          <span class="gc-links"><a class="action-link" href="${ghUrl(it.full_name)}">GitHub</a><span class="link-sep" aria-hidden="true">·</span><a class="action-link" href="${marketUrl(it.full_name)}">市场</a></span>
        </div>
      </div>
      <div class="pr-score-col">
        <div class="pr-score">${it.scores.total_100.toFixed(2)}</div>
        <div class="gc-score-sub">综合总分</div>
        <div class="pr-radar">${miniRadarSvg(it.scores, `radar-top10-${idx + 1}`)}</div>
      </div>
    </article>
  `

  // Page 12: Compact Editorial Grid Cards (#04 - #10)
  const renderTop10Card = (it, idx) => `
    <article class="gala-card">
      <div class="gc-head">
        <span class="gc-rank">${String(idx + 1).padStart(2, '0')}</span>
        <span class="logo-plate"><img class="gc-logo" src="${repoLogoUri(it.full_name)}" alt="${esc(it.full_name)}"/></span>
        <div class="gc-title-wrap">
          <div class="gc-repo">${esc(it.full_name)}</div>
          <div class="gc-meta"><span class="gc-cat">${esc(it.category_zh)}</span> · 维护 ${it.lifespan_days} 天</div>
        </div>
        <div class="gc-score-box">
          <div class="gc-score">${it.scores.total_100.toFixed(2)}</div>
          <div class="gc-score-sub">总分</div>
        </div>
      </div>
      <div class="gc-body">
        <div class="gc-text">
          <div class="gc-kpis">
            <div><span class="k">Stars</span><span class="v">${fmt(it.stars)}</span></div>
            <div><span class="k">净周下载</span><span class="v">${fmt(it.weekly_dl)}</span></div>
            <div><span class="k">镜像</span><span class="v">${it.mirror_share_pct}%</span></div>
          </div>
          <p class="gc-citation">${esc(it.citation)}</p>
          <p class="gc-evidence">${esc(it.evidence)}</p>
          ${renderScoreStrip(it.scores)}
          <div class="gc-links">
            <a class="action-link" href="${ghUrl(it.full_name)}">GitHub 源仓</a>
            <span class="link-sep" aria-hidden="true">·</span>
            <a class="action-link" href="${marketUrl(it.full_name)}">DSH Market Pro</a>
          </div>
        </div>
        <div class="gc-radar">${miniRadarSvg(it.scores, `radar-top10-${idx + 1}`)}</div>
      </div>
    </article>
  `

  const top10PodiumHtml = top10Winners.slice(0, 3).map((it, idx) => renderPodiumRow(it, idx)).join('')
  const top10MidSixHtml = top10Winners.slice(3, 9).map((it, idx) => renderTop10Card(it, idx + 3)).join('')
  const top10TenthHtml = renderTop10Card(top10Winners[9], 9)

  const top10NomineesHtml = top10Award.nominees.map((it) => `
    <span class="nom-entry"><img src="${repoLogoUri(it.full_name)}" alt=""/><strong>${esc(it.full_name.split('/')[1])}</strong><em>${it.scores.total_100.toFixed(1)}</em></span>
  `).join('')

  // Page 13: 2x2 Editorial Gallery Quadrant for Technical Discipline Awards (Full Evidence + 6-Dim Breakdown)
  const renderTechQuad = (aw) => {
    const winnersHtml = aw.winners.map((it) => `
      <div class="tq-winner">
        <div class="tq-w-top">
          <span class="logo-plate sm"><img class="ga-logo" src="${repoLogoUri(it.full_name)}" alt="${esc(it.full_name)}"/></span>
          <div class="tq-w-title">
            <div class="ga-name"><span class="gold-star" aria-hidden="true">★</span>${esc(it.full_name)}</div>
            <div class="ga-stats">${fmt(it.stars)}★ · 净周下载 ${fmt(it.weekly_dl)} · 镜像 ${it.mirror_share_pct}%</div>
          </div>
          <div class="tq-score">${it.scores.total_100.toFixed(2)}</div>
        </div>
        <p class="tq-cite">${esc(it.citation)}</p>
        <p class="tq-ev">${esc(it.evidence)}</p>
        ${renderScoreStrip(it.scores)}
        <div class="tq-foot">
          <span class="ga-stats">维护 ${it.lifespan_days} 天 · ${esc(it.category_zh)}</span>
          <span class="ga-actions"><a class="action-link" href="${ghUrl(it.full_name)}">GitHub</a><span class="link-sep" aria-hidden="true">·</span><a class="action-link" href="${marketUrl(it.full_name)}">市场</a></span>
        </div>
      </div>
    `).join('')
    const nomsHtml = aw.nominees.map((it) => `<span class="nom-entry"><img src="${repoLogoUri(it.full_name)}" alt=""/><strong>${esc(it.full_name.split('/')[1])}</strong><em>${it.scores.total_100.toFixed(1)}</em></span>`).join('')
    return `
      <article class="tech-quad">
        <div class="tq-head">
          <h4 class="ga-title"><span class="ga-num">${esc(aw.id.slice(0, 2))}</span>${esc(aw.title_zh)}</h4>
          <p class="tq-rule">${esc(aw.rule_summary)}</p>
        </div>
        <div class="tq-winners">${winnersHtml}</div>
        <div class="ga-noms"><span class="ga-nom-label">提名：</span>${nomsHtml}</div>
      </article>
    `
  }

  // Page 14: Open-Paper Horizontal List for 5 Discovery Awards
  const renderDiscoveryBlock = (aw) => {
    const winnersHtml = aw.winners.map((it) => `
      <div class="ga-winner">
        <span class="logo-plate sm"><img class="ga-logo" src="${repoLogoUri(it.full_name)}" alt="${esc(it.full_name)}"/></span>
        <div class="ga-info">
          <div class="ga-name"><span class="gold-star" aria-hidden="true">★</span>${esc(it.full_name)} <span class="ga-score">${it.scores.total_100.toFixed(2)} 分</span></div>
          <div class="ga-stats">${fmt(it.stars)}★ · 净周下载 ${fmt(it.weekly_dl)} · 镜像 ${it.mirror_share_pct}% · 维护 ${it.lifespan_days} 天</div>
          <div class="ga-cite">${esc(it.citation)}</div>
        </div>
        <div class="ga-actions"><a class="action-link" href="${ghUrl(it.full_name)}">GitHub</a><span class="link-sep" aria-hidden="true">·</span><a class="action-link" href="${marketUrl(it.full_name)}">市场</a></div>
      </div>
    `).join('')
    const nomsHtml = aw.nominees.map((it) => `<span class="nom-entry"><img src="${repoLogoUri(it.full_name)}" alt=""/><strong>${esc(it.full_name.split('/')[1])}</strong><em>${it.scores.total_100.toFixed(1)}</em></span>`).join('')
    return `
      <div class="ga-block compact">
        <div class="ga-head">
          <div class="ga-head-left">
            <h4 class="ga-title"><span class="ga-num">${esc(aw.id.slice(0, 2))}</span>${esc(aw.title_zh)}</h4>
            <div class="ga-group">${esc(aw.group)}</div>
          </div>
          <div class="ga-rule">${esc(aw.rule_summary)}</div>
        </div>
        <div class="ga-winners">${winnersHtml}</div>
        <div class="ga-noms"><span class="ga-nom-label">年度提名：</span>${nomsHtml}</div>
      </div>
    `
  }

  // Page 15 Upper: Side-by-Side Parallel Track Columns (11 | 12) with Source Evidence
  const renderParallelColumn = (aw) => {
    const winnersHtml = aw.winners.map((it) => `
      <div class="pc-winner">
        <div class="pc-top">
          <span class="logo-plate sm"><img class="ga-logo" src="${repoLogoUri(it.full_name)}" alt="${esc(it.full_name)}"/></span>
          <div class="pc-title">
            <div class="ga-name"><span class="gold-star" aria-hidden="true">★</span>${esc(it.full_name)}</div>
            <div class="ga-stats">${fmt(it.stars)}★ · ${it.weekly_dl > 0 ? `周下载 ${fmt(it.weekly_dl)} · 镜像 ${it.mirror_share_pct}%` : '非 npm 跨端载体'} · ${it.lifespan_days} 天</div>
          </div>
          <div class="tq-score">${it.scores.total_100.toFixed(2)}</div>
        </div>
        <p class="pc-cite">${esc(it.citation)}</p>
        <p class="tq-ev">${esc(it.evidence)}</p>
        <div class="pc-links"><a class="action-link" href="${ghUrl(it.full_name)}">GitHub</a><span class="link-sep" aria-hidden="true">·</span><a class="action-link" href="${marketUrl(it.full_name)}">市场</a></div>
      </div>
    `).join('')
    const nomsHtml = aw.nominees.map((it) => `<span class="nom-entry"><img src="${repoLogoUri(it.full_name)}" alt=""/><strong>${esc(it.full_name.split('/')[1])}</strong><em>${it.scores.total_100.toFixed(1)}</em></span>`).join('')
    return `
      <article class="parallel-col">
        <div class="pc-head">
          <h4 class="ga-title"><span class="ga-num">${esc(aw.id.slice(0, 2))}</span>${esc(aw.title_zh)}</h4>
          <p class="tq-rule">${esc(aw.rule_summary)}</p>
        </div>
        <div class="pc-list">${winnersHtml}</div>
        <div class="ga-noms"><span class="ga-nom-label">提名：</span>${nomsHtml}</div>
      </article>
    `
  }

  // Page 15 Lower: 3-Column Builder Portrait Gallery (13) with Top Representative Repos
  const renderBuilderPortrait = (b) => {
    const topReposHtml = (b.top_repos || []).slice(0, 3).map((r) =>
      `<div class="bc-repo-row"><span>${esc(r.full_name.split('/')[1])}</span><em>${fmt(r.stars)}★</em></div>`
    ).join('')
    return `
      <article class="builder-card">
        <div class="bc-head">
          <span class="logo-plate"><img class="bc-logo" src="${builderLogoUri(b.owner)}" alt="${esc(b.owner)}"/></span>
          <div class="bc-title">
            <div class="ga-name"><span class="gold-star" aria-hidden="true">★</span>${esc(b.owner)}</div>
            <div class="ga-score" style="margin-left:0;">综合指数 ${b.builder_score}</div>
          </div>
          <a class="action-link" href="https://github.com/${esc(b.owner)}">GitHub</a>
        </div>
        <div class="bc-stats">${b.eligible_repos} 合规仓 · ${fmt(b.total_stars)}★ · 周下载 ${fmt(b.total_weekly_dl)} · 12 月活跃 ${b.dec_active_pct}%</div>
        <p class="bc-cite">${esc(b.citation)}</p>
        <div class="bc-repos">${topReposHtml}</div>
      </article>
    `
  }

  const techQuadsHtml = techAwards.map(renderTechQuad).join('')
  const discoveryHtml = discoveryAwards.map(renderDiscoveryBlock).join('')
  const parallelColsHtml = `${renderParallelColumn(crossFormAward)}${renderParallelColumn(bridgeAward)}`
  const builderPortraitsHtml = builderAward.winners.map(renderBuilderPortrait).join('')
  const builderNomsHtml = builderAward.nominees.map((b) => `<span class="nom-entry"><img src="${builderLogoUri(b.owner)}" alt=""/><strong>${esc(b.owner)}</strong><em>${b.builder_score}</em></span>`).join('')

  const milestoneRowsHtml = oh.releases_summary.milestones.map((ms) => {
    const delta = ms.avg_daily_before_7d ? ((ms.avg_daily_after_7d - ms.avg_daily_before_7d) / ms.avg_daily_before_7d) * 100 : null
    const dStr = delta === null ? '—' : `${delta >= 0 ? '+' : ''}${delta.toFixed(1)}%`
    return `<tr><td><code>${esc(ms.tag)}</code></td><td class="c">${ms.published_at.slice(5)}</td><td class="r">${ms.avg_daily_before_7d}</td><td class="r">${fmt(ms.same_day_creations)}</td><td class="r">${ms.avg_daily_after_7d}</td><td class="r ${delta !== null && delta > 0 ? 'pos' : ''}">${dStr}</td></tr>`
  }).join('')

  const cohortRowsHtml = bc.cohort_matrix.map((c) => `
    <tr class="${c.month === '2026-09' ? 'hl-row' : ''}">
      <td><strong>${c.month}</strong></td>
      <td class="r">${fmt(c.total)}</td>
      <td class="r">${c.lt_1h_pct}%</td>
      <td class="r">${c.lt_24h_pct}%</td>
      <td class="r">${c.month === '2026-12' ? '未满' : `${c.gte_30d_pct}%`}</td>
      <td class="r">${c.month >= '2026-11' ? '未满' : `${c.gte_60d_pct}%`}</td>
      <td class="r">${c.pushed_dec_pct}%</td>
      <td class="r">${c.stars_10_pct}%</td>
    </tr>
  `).join('')

  const baselineStepsHtml = ec.host_baseline_versions
    .map((v, i) => `<span class="step-pill">${esc(v)}</span>${i < ec.host_baseline_versions.length - 1 ? '<span class="step-arrow" aria-hidden="true">→</span>' : ''}`)
    .join('')

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>2026 DSH 生态年度报告 — DeepSeek Harness 生态首年演进、治理审计与年度评选</title>
<style>
  @font-face {
    font-family: 'Noto Sans SC';
    src: local('Noto Sans SC'), local('Noto Sans CJK SC'), url('file:///C:/Windows/Fonts/NotoSansSC-VF.ttf') format('truetype');
    font-weight: 100 900;
    font-display: swap;
  }
  @font-face {
    font-family: 'Noto Serif SC';
    src: local('Noto Serif SC'), local('Noto Serif CJK SC'), url('file:///C:/Windows/Fonts/NotoSerifSC-VF.ttf') format('truetype');
    font-weight: 200 900;
    font-display: swap;
  }

  :root {
    /* =========================================================================
       UNIFIED EDITORIAL DESIGN TOKEN SYSTEM (1rem = 16px PURE)
       - Font Sizes  : STRICTLY 5 TIERS (13 / 15 / 18 / 26 / 56px screen; 7.4 / 8.8 / 10.8 / 17.5 / 40pt print)
       - Line Heights: STRICTLY 4 TIERS (--lh-display / heading / body / compact)
       - Font Weights: STRICTLY 3 TIERS (--fw-regular / semibold / bold)
       - Opacities   : STRICTLY 4 TIERS (--op-primary / body / muted / hairline — 100% WCAG AA/AAA verified)
       ========================================================================= */
    --fs-display: clamp(2.625rem, 4.6vw, 3.5rem);
    --fs-title: 1.625rem;
    --fs-subhead: 1.125rem;
    --fs-body: 0.9375rem;
    --fs-caption: 0.8125rem;

    --lh-display: 1.08;
    --lh-heading: 1.24;
    --lh-body: 1.56;
    --lh-compact: 1.36;

    --fw-regular: 400;
    --fw-semibold: 600;
    --fw-bold: 700;

    --op-primary: 0.96;
    --op-body: 0.82;
    --op-muted: 0.68;
    --op-hairline: 0.12;

    --ink: rgba(15, 23, 42, var(--op-primary));
    --body: rgba(15, 23, 42, var(--op-body));
    --muted: rgba(15, 23, 42, var(--op-muted));
    --rule: rgba(15, 23, 42, var(--op-hairline));
    --rule-strong: rgba(15, 23, 42, 0.26);

    --paper: #FFFFFF;
    --canvas: #EEF2F6;
    --surface: #F5F7FA;
    --surface-alt: #EFF3F8;

    --accent: #2563EB;
    --accent-text: #1D4ED8;
    --accent-soft: #EFF6FF;
    --teal: #0D9488;
    --teal-text: #0F766E;
    --teal-soft: #F0FDFA;
    --amber: #D97706;
    --amber-text: #B45309;
    --amber-soft: #FFFDF7;
    --red: #DC2626;
    --red-text: #B91C1C;
    --red-soft: #FEF2F2;

    --radius-lg: 14px;
    --radius-md: 10px;
    --radius-sm: 6px;

    --font-sans: 'Noto Sans SC', 'Microsoft YaHei', Arial, sans-serif;
    --font-serif: 'Noto Serif SC', Georgia, serif;
    --font-mono: 'Cascadia Mono', 'Consolas', monospace;
    --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  }

  * { box-sizing: border-box; }
  html {
    font-size: 16px;
    scroll-behavior: smooth;
    text-autospace: normal;
    margin: 0;
    padding: 0;
  }
  body {
    margin: 0;
    padding: 0;
    background: var(--canvas);
    color: var(--body);
    font-family: var(--font-sans);
    font-size: var(--fs-body);
    font-weight: var(--fw-regular);
    line-height: var(--lh-body);
    font-variant-numeric: tabular-nums;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  h1, h2, h3, h4 { text-wrap: balance; font-weight: var(--fw-bold); }
  p { text-wrap: pretty; }
  strong { font-weight: var(--fw-semibold); color: var(--ink); }
  a {
    color: var(--accent-text);
    text-decoration: none;
    transition: color 180ms var(--ease-out), background-color 180ms var(--ease-out);
  }
  a:hover { text-decoration: underline; }
  a:focus-visible, summary:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
    border-radius: var(--radius-sm);
  }
  code {
    font-family: var(--font-mono);
    font-size: inherit;
    background: var(--surface-alt);
    padding: 1px 4px;
    border-radius: var(--radius-sm);
    color: var(--ink);
  }

  /* ================= DESKTOP SIDEBAR & MOBILE STICKY NAV ================= */
  .web-sidebar {
    position: fixed;
    top: 24px;
    left: 20px;
    width: 212px;
    background: var(--paper);
    border-radius: var(--radius-lg);
    padding: 16px 14px;
    box-shadow: 0 4px 24px rgba(15, 23, 42, 0.06);
    z-index: 20;
  }
  .web-sidebar .sb-brand {
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: var(--font-serif);
    font-size: var(--fs-subhead);
    font-weight: var(--fw-bold);
    line-height: var(--lh-heading);
    color: var(--ink);
    margin-bottom: 10px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--rule);
  }
  .web-sidebar .sb-brand img { width: 20px; height: 20px; }
  .web-sidebar a {
    display: flex;
    align-items: center;
    min-height: 28px;
    padding: 3px 8px;
    color: var(--body);
    font-size: var(--fs-caption);
    line-height: var(--lh-compact);
    border-radius: var(--radius-sm);
  }
  .web-sidebar a:hover { background: var(--accent-soft); color: var(--accent-text); text-decoration: none; }

  .mobile-nav {
    display: none;
    position: sticky;
    top: 0;
    z-index: 30;
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--rule);
  }
  .mobile-nav summary {
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 48px;
    padding: 0 16px;
    cursor: pointer;
    font-size: var(--fs-body);
    font-weight: var(--fw-bold);
    line-height: var(--lh-heading);
    color: var(--ink);
  }
  .mobile-nav summary::-webkit-details-marker { display: none; }
  .mobile-nav .mn-brand { display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-serif); }
  .mobile-nav .mn-brand img { width: 20px; height: 20px; }
  .mobile-nav .mn-toggle { color: var(--accent-text); font-family: var(--font-sans); font-size: var(--fs-caption); font-weight: var(--fw-semibold); }
  .mobile-nav:not([open]) .mn-links { display: none; }
  .mobile-nav .mn-links {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 12px;
    padding: 6px 16px 14px 16px;
    border-top: 1px solid var(--rule);
    background: var(--paper);
  }
  .mobile-nav .mn-links a {
    display: flex;
    align-items: center;
    min-height: 44px;
    font-size: var(--fs-caption);
    line-height: var(--lh-compact);
    color: var(--body);
    border-bottom: 1px solid var(--surface-alt);
  }

  /* ================= DOCUMENT WRAPPER & BASE SHEET ================= */
  .doc-wrap {
    max-width: 920px;
    width: 100%;
    margin: 24px auto 48px auto;
    display: flex;
    flex-direction: column;
    gap: 22px;
  }
  .report-sheet {
    background: var(--paper);
    padding: 38px 46px;
    border-radius: var(--radius-lg);
    box-shadow: 0 4px 30px rgba(15, 23, 42, 0.06);
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  /* ================= SHARED TYPOGRAPHIC PRIMITIVES ================= */
  .ch-title {
    display: flex;
    align-items: baseline;
    gap: 12px;
    font-family: var(--font-serif);
    font-size: var(--fs-title);
    font-weight: var(--fw-bold);
    line-height: var(--lh-heading);
    color: var(--ink);
    margin: 0;
    padding-bottom: 9px;
    border-bottom: 1.5px solid var(--ink);
  }
  .ch-idx {
    font-family: var(--font-sans);
    font-size: var(--fs-caption);
    font-weight: var(--fw-bold);
    line-height: var(--lh-compact);
    color: var(--accent-text);
    flex-shrink: 0;
  }
  .sheet-running-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    padding-bottom: 8px;
    border-bottom: 1.5px solid var(--ink);
  }
  .sheet-running-head .srh-title {
    display: flex;
    align-items: baseline;
    gap: 10px;
    font-family: var(--font-serif);
    font-size: var(--fs-title);
    font-weight: var(--fw-bold);
    line-height: var(--lh-heading);
    color: var(--ink);
    margin: 0;
  }
  .gala-folio {
    font-size: var(--fs-caption);
    font-weight: var(--fw-semibold);
    line-height: var(--lh-compact);
    color: var(--muted);
    white-space: nowrap;
  }
  .track-thesis { margin: 0; font-size: var(--fs-body); line-height: var(--lh-body); color: var(--muted); }
  h3.sub {
    font-family: var(--font-serif);
    font-size: var(--fs-subhead);
    font-weight: var(--fw-bold);
    line-height: var(--lh-heading);
    color: var(--ink);
    margin: 0;
    padding-bottom: 4px;
    border-bottom: 1px solid var(--rule);
  }
  .fig { margin: 0; }
  .fig img { width: auto; max-width: 100%; height: auto; display: block; margin: 0 auto; object-fit: contain; }
  .fig figcaption {
    font-size: var(--fs-caption);
    line-height: var(--lh-compact);
    color: var(--muted);
    margin-top: 5px;
    padding-top: 4px;
    border-top: 1px solid var(--rule);
  }

  /* Open Hairline Metric Ribbon (Pure Typography on White Paper — Zero Gray Boxes) */
  .hairline-ribbon {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    border-top: 1.5px solid var(--ink);
    border-bottom: 1px solid var(--rule);
    padding: 12px 0;
  }
  .hairline-ribbon.cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .hr-cell { padding: 0 14px; border-right: 1px solid var(--rule); min-width: 0; }
  .hr-cell:first-child { padding-left: 0; }
  .hr-cell:last-child { border-right: none; padding-right: 0; }
  .hr-k { font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--muted); margin-bottom: 4px; }
  .hr-v { font-family: var(--font-serif); font-size: var(--fs-title); font-weight: var(--fw-bold); line-height: var(--lh-display); color: var(--ink); letter-spacing: -0.02em; }
  .hr-v.accent { color: var(--accent-text); }
  .hr-v.teal { color: var(--teal-text); }
  .hr-v.amber { color: var(--amber-text); }
  .hr-v.red { color: var(--red-text); }
  .hr-s { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); margin-top: 4px; }

  /* Booktabs Data Tables */
  .table-scroll { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
  table.data {
    width: 100%;
    border-collapse: collapse;
    font-size: var(--fs-body);
    line-height: var(--lh-compact);
    border-top: 1.5px solid var(--ink);
    border-bottom: 1.5px solid var(--ink);
  }
  table.data th {
    background: var(--surface);
    color: var(--ink);
    font-size: var(--fs-caption);
    font-weight: var(--fw-semibold);
    text-align: left;
    padding: 6.5px 8px;
    border-bottom: 1px solid var(--rule-strong);
    white-space: nowrap;
  }
  table.data td { padding: 6px 8px; border-bottom: 1px solid var(--rule); vertical-align: top; color: var(--body); }
  table.data tbody tr:last-child td { border-bottom: none; }
  table.data tr.hl-row td { background: var(--teal-soft); font-weight: var(--fw-semibold); }
  table.data th.r, table.data td.r { text-align: right; white-space: nowrap; }
  table.data th.c, table.data td.c { text-align: center; white-space: nowrap; }
  table.data td.pos { color: var(--teal-text); font-weight: var(--fw-bold); }

  /* Semantic Left-Bar Notes */
  .note-bar {
    background: var(--teal-soft);
    border-left: 3px solid var(--teal);
    border-radius: 0 var(--radius-md) var(--radius-md) 0;
    padding: 10px 14px;
    font-size: var(--fs-body);
    line-height: var(--lh-body);
    color: var(--body);
  }
  .note-bar.blue { background: var(--accent-soft); border-left-color: var(--accent); }
  .note-bar.amber { background: var(--amber-soft); border-left-color: var(--amber); }
  .note-bar.red { background: var(--red-soft); border-left-color: var(--red); }

  .action-link {
    display: inline-flex;
    align-items: center;
    min-height: 26px;
    padding: 2px 6px;
    margin: -2px -4px;
    border-radius: var(--radius-sm);
    color: var(--accent-text);
    font-size: var(--fs-caption);
    font-weight: var(--fw-semibold);
    line-height: var(--lh-compact);
  }
  .action-link:hover { background: var(--accent-soft); text-decoration: none; }
  .x-link { gap: 3px; }
  .x-icon { width: 0.95em; height: 0.95em; display: inline-block; flex-shrink: 0; }
  .link-sep { color: var(--rule-strong); margin: 0 2px; }

  /* ================= PAGE 01: FORMAL MINIMALIST MONOGRAPH COVER ================= */
  .cover-masthead {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding-bottom: 14px;
    border-bottom: 1px solid var(--rule);
  }
  .brand-lockup { display: flex; align-items: center; gap: 10px; }
  .brand-lockup img { width: 24px; height: 24px; flex-shrink: 0; }
  .brand-lockup .b-name { font-size: var(--fs-body); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--ink); letter-spacing: 0.01em; }
  .edition-mark { font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--muted); white-space: nowrap; }

  .cover-hero { display: flex; flex-direction: column; gap: 15px; padding-top: 24px; }
  .cover-dsh-lockup { display: inline-flex; align-items: center; gap: 10px; }
  .cover-dsh-lockup .dsh-main-logo { width: 28px; height: 28px; display: block; flex-shrink: 0; border: none; background: transparent; }
  .cover-dsh-sep { width: 1px; height: 16px; background: var(--rule-strong); display: inline-block; }
  .cover-dsh-label { font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--muted); letter-spacing: 0.04em; }
  .cover-title {
    font-family: var(--font-serif);
    font-size: var(--fs-display);
    font-weight: var(--fw-bold);
    line-height: var(--lh-display);
    color: var(--ink);
    margin: 4px 0 0 0;
    letter-spacing: -0.025em;
  }
  .cover-accent-rule { width: 52px; height: 3px; background: var(--accent); margin: 2px 0; }
  .cover-lead-line {
    font-family: var(--font-serif);
    font-size: var(--fs-subhead);
    font-weight: var(--fw-semibold);
    line-height: var(--lh-heading);
    color: var(--ink);
    margin: 0;
  }
  .cover-subtitle {
    font-size: var(--fs-body);
    font-weight: var(--fw-regular);
    line-height: var(--lh-body);
    color: var(--muted);
    margin: 0;
    max-width: 42ic;
  }

  .cover-horizon { display: flex; flex-direction: column; gap: 8px; padding: 14px 0 6px 0; }
  .cover-horizon-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 16px;
    font-size: var(--fs-caption);
    font-weight: var(--fw-semibold);
    line-height: var(--lh-compact);
    color: var(--muted);
  }
  .ch-legend { display: inline-flex; align-items: center; gap: 14px; flex-wrap: wrap; }
  .ch-leg-item { display: inline-flex; align-items: center; gap: 6px; }
  .ch-leg-sw { width: 14px; height: 2px; display: inline-block; border-radius: 1px; }
  .ch-leg-sw.slate { background: rgba(15, 23, 42, 0.55); }
  .ch-leg-sw.blue { background: var(--accent); }
  .cover-pulse-svg { width: 100%; height: auto; display: block; }

  .cover-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    font-size: var(--fs-caption);
    line-height: var(--lh-compact);
    color: var(--muted);
    gap: 6px 14px;
    padding-top: 12px;
    border-top: 1px solid var(--rule);
  }

  /* ================= PAGE 17: DEDICATED FORMAL BACK COVER ================= */
  .back-cover {
    background: linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 72%, #F8FAFC 100%);
  }
  .bc-top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 14px;
    border-bottom: 1px solid var(--rule);
    font-size: var(--fs-caption);
    font-weight: var(--fw-semibold);
    line-height: var(--lh-compact);
    color: var(--muted);
  }
  .bc-center {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px 0 12px 0;
  }
  .bc-identity { display: flex; flex-direction: column; gap: 10px; }
  .bc-identity-mark { display: inline-flex; align-items: center; gap: 10px; }
  .bc-identity-mark img { width: 30px; height: 30px; display: block; }
  .bc-identity-mark span { font-size: var(--fs-body); font-weight: var(--fw-bold); color: var(--ink); }
  .bc-heading {
    font-family: var(--font-serif);
    font-size: var(--fs-title);
    font-weight: var(--fw-bold);
    line-height: var(--lh-heading);
    color: var(--ink);
    margin: 0;
  }
  .bc-lead {
    font-size: var(--fs-body);
    line-height: var(--lh-body);
    color: var(--muted);
    margin: 0;
    max-width: 44ic;
  }
  .bc-access-ledger {
    border-top: 1.5px solid var(--ink);
    border-bottom: 1px solid var(--rule);
    display: flex;
    flex-direction: column;
  }
  .bc-access-row {
    display: grid;
    grid-template-columns: 0.34fr 0.66fr;
    gap: 16px;
    padding: 13px 0;
    border-bottom: 1px solid var(--rule);
    align-items: baseline;
  }
  .bc-access-row:last-child { border-bottom: none; }
  .bc-ar-label { font-size: var(--fs-body); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--ink); }
  .bc-ar-body { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
  .bc-ar-desc { font-size: var(--fs-body); line-height: var(--lh-compact); color: var(--body); margin: 0; }

  .bc-follow-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 16px;
    padding: 13px 16px;
    background: var(--surface);
    border-radius: var(--radius-md);
  }
  .bc-follow-text { font-size: var(--fs-body); line-height: var(--lh-compact); color: var(--body); }
  .bc-follow-handle { font-size: var(--fs-subhead); font-weight: var(--fw-bold); }

  .bc-accent-rule { width: 42px; height: 2.5px; background: var(--accent); }

  .bc-lower-anchor {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .bc-meta-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    border-top: 1.5px solid var(--ink);
    border-bottom: 1px solid var(--rule);
    padding: 12px 0;
  }
  .bc-meta-cell { padding: 0 12px; border-right: 1px solid var(--rule); min-width: 0; }
  .bc-meta-cell:first-child { padding-left: 0; }
  .bc-meta-cell:last-child { border-right: none; padding-right: 0; }
  .bc-meta-k { font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--muted); margin-bottom: 3px; }
  .bc-meta-v { font-size: var(--fs-body); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--ink); }
  .bc-meta-s { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); margin-top: 2px; }

  .bc-colophon {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .bc-legal-block {
    font-size: var(--fs-caption);
    line-height: var(--lh-body);
    color: var(--muted);
    margin: 0;
  }
  .bc-legal-block strong { color: var(--ink); }

  /* Full-width Appendix Box on Page 16 */
  .appendix-full {
    border-top: 1.5px solid var(--ink);
    padding-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .appendix-full ol { margin: 2px 0; padding-left: 18px; font-size: var(--fs-body); line-height: var(--lh-body); color: var(--body); }
  .appendix-full li { margin-bottom: 3px; }
  .appendix-freeze {
    background: var(--surface);
    border-radius: var(--radius-md);
    padding: 10px 14px;
    font-size: var(--fs-caption);
    line-height: var(--lh-body);
    color: var(--body);
    margin: 0;
  }

  /* ================= PAGE 02: ASYMMETRIC MAGAZINE EXEC SUMMARY ================= */
  .exec-spread {
    display: grid;
    grid-template-columns: 0.36fr 0.64fr;
    gap: 24px;
    align-items: start;
  }
  .exec-rail {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding-right: 20px;
    border-right: 1px solid var(--rule);
  }
  .exec-toc { display: flex; flex-direction: column; }
  .toc-item {
    display: flex;
    align-items: baseline;
    gap: 8px;
    padding: 4.5px 0;
    border-bottom: 1px solid var(--rule);
    font-size: var(--fs-caption);
    line-height: var(--lh-compact);
    color: var(--body);
  }
  .toc-item:last-child { border-bottom: none; }
  .toc-item .tn { font-weight: var(--fw-bold); color: var(--accent-text); min-width: 18px; }
  .exec-mini-stats {
    background: var(--surface);
    border-radius: var(--radius-md);
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .ems-item { border-bottom: 1px solid var(--rule); padding-bottom: 8px; }
  .ems-item:last-child { border-bottom: none; padding-bottom: 0; }
  .ems-item .k { font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--muted); }
  .ems-item .v { font-family: var(--font-serif); font-size: var(--fs-subhead); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--ink); margin: 2px 0; }
  .ems-item .s { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--accent-text); }

  .finding-list { display: flex; flex-direction: column; }
  .finding-row { display: grid; grid-template-columns: 24px 1fr; gap: 10px; padding: 7px 0; border-bottom: 1px solid var(--rule); }
  .finding-row:first-child { padding-top: 0; }
  .finding-row:last-child { border-bottom: none; padding-bottom: 0; }
  .finding-row .fn { font-size: var(--fs-caption); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--accent-text); padding-top: 2px; }
  .finding-row h4 { margin: 0 0 2px 0; font-size: var(--fs-subhead); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--ink); }
  .finding-row p { margin: 0; font-size: var(--fs-body); line-height: var(--lh-body); color: var(--body); }

  /* ================= PAGE 03: CH01 HOST ANATOMY (TABLE + COMMENTARY SIDE-BY-SIDE) ================= */
  .split-table-note {
    display: grid;
    grid-template-columns: 1.45fr 0.85fr;
    gap: 18px;
    align-items: start;
  }
  .stn-side { display: flex; flex-direction: column; gap: 10px; }
  .stn-side p { margin: 0; font-size: var(--fs-body); line-height: var(--lh-body); color: var(--body); }

  /* ================= PAGE 04: CH02 PART 1 (HERO STATEMENT + TABLE/TIMELINE SPLIT) ================= */
  .hero-split {
    display: grid;
    grid-template-columns: 1.32fr 0.68fr;
    gap: 20px;
    align-items: center;
  }
  .hero-split.reverse { grid-template-columns: 0.66fr 1.34fr; }
  .hero-split p { margin: 0; font-size: var(--fs-body); line-height: var(--lh-body); color: var(--body); }
  .monument-stat {
    border-left: 3px solid var(--accent);
    padding: 4px 0 4px 16px;
  }
  .monument-stat.teal { border-left-color: var(--teal); }
  .monument-stat.amber { border-left-color: var(--amber); }
  .monument-stat.crimson { border-left-color: var(--red); }
  .ms-val {
    font-family: var(--font-serif);
    font-size: var(--fs-title);
    font-weight: var(--fw-bold);
    line-height: var(--lh-display);
    color: var(--accent-text);
    letter-spacing: -0.02em;
    margin-bottom: 4px;
  }
  .monument-stat.teal .ms-val { color: var(--teal-text); }
  .monument-stat.amber .ms-val { color: var(--amber-text); }
  .monument-stat.crimson .ms-val { color: var(--red-text); }
  .ms-lbl { font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--ink); margin-bottom: 2px; }
  .ms-cap { margin: 0; font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }

  .cohort-split {
    display: grid;
    grid-template-columns: 1.52fr 0.88fr;
    gap: 18px;
    align-items: start;
  }
  .stage-rail {
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding-left: 14px;
    border-left: 1px solid var(--rule);
  }
  .stage-step .st-k { font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--accent-text); }
  .stage-step.teal .st-k { color: var(--teal-text); }
  .stage-step.amber .st-k { color: var(--amber-text); }
  .stage-step .st-v { font-family: var(--font-serif); font-size: var(--fs-subhead); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--ink); margin: 1px 0 2px 0; }
  .stage-step p { margin: 0; font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }

  /* ================= PAGE 05 & 06: MAGAZINE COLUMNS & ANNOTATED CHARTS ================= */
  .magazine-cols {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    border-top: 1px solid var(--rule);
    padding-top: 12px;
  }
  .magazine-cols.cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
  .magazine-cols.cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
  .mc-col { min-width: 0; }
  .mc-col:not(:last-child) { padding-right: 16px; border-right: 1px solid var(--rule); }
  .mc-k { font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--accent-text); margin-bottom: 3px; }
  .mc-k.teal { color: var(--teal-text); }
  .mc-k.amber { color: var(--amber-text); }
  .mc-k.red { color: var(--red-text); }
  .mc-col h4 { font-family: var(--font-serif); font-size: var(--fs-subhead); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--ink); margin: 0 0 4px 0; }
  .mc-col p { margin: 0; font-size: var(--fs-body); line-height: var(--lh-body); color: var(--body); }
  .mc-col p.compact { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }

  /* ================= PAGE 08: AUDIT EQUATION BANNER & FORENSIC SPLIT ================= */
  .equation-band {
    background: var(--surface);
    border-radius: var(--radius-md);
    padding: 13px 18px;
    display: grid;
    grid-template-columns: 1fr auto 1fr auto 1fr;
    align-items: center;
    gap: 12px;
  }
  .eq-node { min-width: 0; }
  .eq-op { font-family: var(--font-serif); font-size: var(--fs-title); font-weight: var(--fw-bold); color: var(--muted); text-align: center; }
  .eq-k { font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--muted); }
  .eq-v { font-family: var(--font-serif); font-size: var(--fs-title); font-weight: var(--fw-bold); line-height: var(--lh-display); color: var(--ink); margin: 2px 0; }
  .eq-v.red { color: var(--red-text); }
  .eq-v.teal { color: var(--teal-text); }
  .eq-s { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }

  .audit-bottom-split {
    display: grid;
    grid-template-columns: 1.38fr 0.92fr;
    gap: 18px;
    align-items: stretch;
  }
  .forensic-index {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 7px;
    border-left: 1px solid var(--rule);
    padding-left: 14px;
  }
  .fi-item { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--body); }
  .fi-item strong { color: var(--ink); }

  /* ================= PAGE 09: ENGINEERING PROPORTION BAR & HOST STEPPER ================= */
  .eng-hero {
    display: grid;
    grid-template-columns: 0.92fr 1.08fr;
    gap: 20px;
    align-items: center;
    background: var(--surface);
    border-radius: var(--radius-md);
    padding: 14px 18px;
  }
  .eng-meter .em-top { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin-bottom: 6px; }
  .eng-meter .em-val { font-family: var(--font-serif); font-size: var(--fs-title); font-weight: var(--fw-bold); line-height: var(--lh-display); color: var(--ink); }
  .eng-meter .em-sub { font-size: var(--fs-caption); font-weight: var(--fw-semibold); color: var(--teal-text); }
  .prop-bar { height: 9px; border-radius: 5px; overflow: hidden; display: flex; background: rgba(15, 23, 42, 0.08); margin-bottom: 7px; }
  .pb-seg-1 { background: var(--teal); }
  .pb-seg-2 { background: var(--accent); }
  .pb-seg-3 { background: rgba(15, 23, 42, 0.16); }
  .pb-legend { display: flex; flex-wrap: wrap; gap: 6px 12px; font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }
  .pb-dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; margin-right: 4px; vertical-align: middle; }

  .baseline-strip {
    background: var(--amber-soft);
    border-left: 3px solid var(--amber);
    border-radius: 0 var(--radius-md) var(--radius-md) 0;
    padding: 10px 14px;
  }
  .baseline-steps { display: flex; flex-wrap: wrap; align-items: center; gap: 4.5px; margin: 6px 0; }
  .step-pill { font-family: var(--font-mono); font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--ink); background: var(--paper); border-radius: var(--radius-sm); padding: 2px 6px; }
  .step-arrow { color: var(--amber-text); font-size: var(--fs-caption); font-weight: var(--fw-bold); }
  .baseline-note { margin: 3px 0 0 0; font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--body); }

  /* 6-Bucket Lifecycle Bar (Page 04), Engineering 3-Col Ledger (Page 09), Score Strip & Builder Repos (Pages 11-15) */
  .life-module { display: flex; flex-direction: column; gap: 7px; border-top: 1px solid var(--rule); padding-top: 9px; }
  .life-bar { height: 10px; border-radius: 5px; overflow: hidden; display: flex; gap: 1.5px; }
  .life-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 8px; }
  .lg-item { min-width: 0; }
  .lg-k { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }
  .lg-v { font-family: var(--font-serif); font-size: var(--fs-subhead); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--ink); }
  .lg-c { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }

  .eng-ledger-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; border-top: 1px solid var(--rule); padding-top: 9px; }
  .el-col { min-width: 0; }
  .el-col:not(:last-child) { padding-right: 14px; border-right: 1px solid var(--rule); }
  .el-col h4 { font-family: var(--font-serif); font-size: var(--fs-subhead); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--ink); margin: 0 0 5px 0; }
  .el-row { display: flex; justify-content: space-between; align-items: baseline; padding: 2.5px 0; border-bottom: 1px solid var(--rule); font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--body); }
  .el-row:last-child { border-bottom: none; }
  .el-row strong { color: var(--ink); }

  .score-strip { display: flex; flex-wrap: wrap; gap: 4px 10px; font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--accent-text); padding-top: 2px; }
  .tq-ev { margin: 0; font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }
  .bc-repos { display: flex; flex-direction: column; gap: 2px; padding-top: 5px; border-top: 1px solid var(--rule); }
  .bc-repo-row { display: flex; justify-content: space-between; gap: 6px; font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--body); }
  .bc-repo-row em { font-style: normal; font-weight: var(--fw-semibold); color: var(--amber-text); white-space: nowrap; }

  .pipeline-strip { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; background: var(--surface); border-radius: var(--radius-md); padding: 10px 14px; }
  .ps-step { min-width: 0; }
  .ps-step:not(:last-child) { padding-right: 10px; border-right: 1px solid var(--rule); }
  .ps-step .pk { font-size: var(--fs-caption); font-weight: var(--fw-bold); line-height: var(--lh-compact); color: var(--accent-text); margin-bottom: 2px; }
  .ps-step .pv { font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--ink); margin-bottom: 2px; }
  .ps-step .pd { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }

  /* ================= PAGE 11–15: FIVE DISTINCT AWARDS COMPOSITIONS ================= */
  .gala-rubric-open {
    display: grid;
    grid-template-columns: 1.38fr 1fr;
    gap: 18px;
    border-bottom: 1px solid var(--rule);
    padding-bottom: 10px;
    font-size: var(--fs-caption);
    line-height: var(--lh-compact);
    color: var(--body);
  }
  .gala-sub {
    font-family: var(--font-serif);
    font-size: var(--fs-subhead);
    font-weight: var(--fw-bold);
    line-height: var(--lh-heading);
    color: var(--ink);
    border-left: 3px solid var(--amber);
    padding-left: 9px;
    margin: 0;
  }
  .gala-sub.blue { border-left-color: var(--accent); }

  /* Page 11: Full-Width Grand Podium Rows (#01 - #03) */
  .podium-stack { display: flex; flex-direction: column; gap: 10px; }
  .podium-row {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 14px;
    align-items: center;
    background: linear-gradient(90deg, var(--amber-soft) 0%, var(--surface) 45%, var(--surface) 100%);
    border-left: 3px solid var(--amber);
    border-radius: 0 var(--radius-md) var(--radius-md) 0;
    padding: 11px 14px;
  }
  .pr-rank-col { display: flex; align-items: center; gap: 9px; }
  .pr-logo { width: 32px; height: 32px; border-radius: 5px; object-fit: cover; display: block; }
  .pr-main { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
  .pr-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; }
  .pr-repo { font-size: var(--fs-subhead); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--ink); }
  .pr-meta { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }
  .pr-citation { margin: 0; font-size: var(--fs-body); line-height: var(--lh-compact); color: var(--body); }
  .pr-foot { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 6px 12px; }
  .pr-evidence { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }
  .pr-score-col { display: flex; align-items: center; gap: 10px; }
  .pr-score { font-family: var(--font-serif); font-size: var(--fs-title); font-weight: var(--fw-bold); line-height: var(--lh-display); color: var(--amber-text); text-align: right; }
  .pr-radar svg { display: block; }

  /* Page 12: #04-#09 Grid + Bottom Split (#10 | Nominees & Telemetry) */
  .gala-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 11px; }
  .gala-card {
    background: var(--surface);
    border-radius: var(--radius-md);
    padding: 12px 14px;
    min-width: 0;
  }
  .gc-head { display: flex; align-items: center; gap: 7px; padding-bottom: 6px; border-bottom: 1px solid var(--rule); }
  .gc-rank {
    font-size: var(--fs-caption);
    font-weight: var(--fw-bold);
    line-height: var(--lh-compact);
    width: 24px;
    height: 24px;
    border-radius: var(--radius-sm);
    background: var(--accent-soft);
    color: var(--accent-text);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .gc-rank.podium { background: var(--amber-text); color: #FFFFFF; }
  .logo-plate {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--paper);
    padding: 2px;
    border-radius: var(--radius-sm);
    flex-shrink: 0;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
  }
  .logo-plate.sm { padding: 1.5px; }
  .logo-plate.lg { padding: 2.5px; }
  .gc-logo { width: 25px; height: 25px; border-radius: 4px; object-fit: cover; display: block; }
  .gc-title-wrap { flex: 1; min-width: 0; }
  .gc-repo { font-size: var(--fs-body); font-weight: var(--fw-bold); line-height: var(--lh-compact); letter-spacing: -0.02em; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .gc-meta { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }
  .gc-cat { color: var(--accent-text); font-weight: var(--fw-semibold); }
  .gc-score-box { text-align: right; flex-shrink: 0; }
  .gc-score { font-family: var(--font-serif); font-size: var(--fs-subhead); font-weight: var(--fw-bold); line-height: var(--lh-display); color: var(--accent-text); }
  .gc-score-sub { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }
  .gc-body { display: grid; grid-template-columns: minmax(0, 1fr) 74px; gap: 8px; align-items: center; padding-top: 6px; }
  .gc-kpis { display: flex; gap: 12px; margin-bottom: 4px; }
  .gc-kpis .k { display: block; font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }
  .gc-kpis .v { font-size: var(--fs-body); font-weight: var(--fw-bold); line-height: var(--lh-compact); color: var(--ink); }
  .gc-citation { margin: 0 0 3px 0; font-size: var(--fs-body); line-height: var(--lh-compact); color: var(--body); }
  .gc-evidence { margin: 0 0 5px 0; font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }
  .gc-links { font-size: var(--fs-caption); display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
  .gc-radar svg { display: block; }

  /* Page 12 Bottom Right Companion Panel next to #10 */
  .top10-companion {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 10px;
    border-top: 1.5px solid var(--ink);
    padding-top: 10px;
    min-width: 0;
  }
  .tc-noms { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; }
  .tc-metrics {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px 12px;
    border-top: 1px solid var(--rule);
    padding-top: 8px;
  }
  .tcm-cell .k { font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--accent-text); }
  .tcm-cell .v { font-family: var(--font-serif); font-size: var(--fs-subhead); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--ink); }
  .tcm-cell .s { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }

  .nom-entry { display: inline-flex; align-items: center; gap: 5px; font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--body); }
  .nom-entry img { width: 16px; height: 16px; border-radius: 50%; object-fit: cover; }
  .nom-entry strong { font-weight: var(--fw-semibold); color: var(--ink); }
  .nom-entry em { font-style: normal; font-weight: var(--fw-bold); color: var(--accent-text); }
  .ga-nom-label { font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--muted); }

  /* Page 13: 2x2 Technical Discipline Editorial Grid */
  .tech-quad-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px 22px;
  }
  .tech-quad {
    border-top: 1.5px solid var(--ink);
    padding-top: 10px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
  }
  .tq-head { display: flex; flex-direction: column; gap: 3px; }
  .tq-rule { margin: 0; font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }
  .tq-winners { display: flex; flex-direction: column; gap: 10px; }
  .tq-winner {
    background: var(--surface);
    border-radius: var(--radius-md);
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .tq-w-top { display: flex; align-items: center; gap: 8px; }
  .tq-w-title { flex: 1; min-width: 0; }
  .tq-score { font-family: var(--font-serif); font-size: var(--fs-subhead); font-weight: var(--fw-bold); color: var(--amber-text); flex-shrink: 0; }
  .tq-cite { margin: 0; font-size: var(--fs-body); line-height: var(--lh-compact); color: var(--body); }
  .tq-foot { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding-top: 4px; border-top: 1px solid var(--rule); }

  /* Page 14: Open-Paper 5-Row Discovery List */
  .ga-stack { display: flex; flex-direction: column; gap: 10px; }
  .ga-block { border-top: 1.5px solid var(--ink); padding-top: 7px; }
  .ga-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding-bottom: 5px; border-bottom: 1px solid var(--rule); }
  .ga-head-left { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }
  .ga-num { font-family: var(--font-sans); font-size: var(--fs-caption); font-weight: var(--fw-bold); color: var(--accent-text); margin-right: 6px; }
  .ga-group { font-size: var(--fs-caption); font-weight: var(--fw-semibold); color: var(--amber-text); }
  .ga-title { margin: 0; font-family: var(--font-serif); font-size: var(--fs-subhead); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--ink); }
  .ga-rule { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); text-align: right; max-width: 50%; }
  .ga-winners { display: flex; flex-direction: column; }
  .ga-winner { display: flex; align-items: center; gap: 10px; padding: 6px 2px; border-bottom: 1px solid var(--rule); }
  .ga-winner:last-child { border-bottom: none; }
  .ga-logo { width: 23px; height: 23px; border-radius: 4px; object-fit: cover; display: block; }
  .ga-info { flex: 1; min-width: 0; }
  .ga-name { font-size: var(--fs-body); font-weight: var(--fw-bold); line-height: var(--lh-compact); color: var(--ink); }
  .gold-star { color: var(--amber-text); margin-right: 4px; }
  .ga-score { color: var(--amber-text); font-size: var(--fs-caption); font-weight: var(--fw-bold); margin-left: 6px; }
  .ga-stats { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); margin-top: 1px; }
  .ga-cite { font-size: var(--fs-body); line-height: var(--lh-compact); color: var(--body); margin-top: 2px; }
  .ga-actions { font-size: var(--fs-caption); white-space: nowrap; display: inline-flex; align-items: center; gap: 2px; }
  .ga-noms {
    margin-top: 3px;
    padding: 5px 9px;
    background: var(--surface);
    border-radius: var(--radius-sm);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 11px;
  }

  /* Page 15: Parallel Columns (11 | 12) + 3-Col Builder Portrait Gallery (13) */
  .parallel-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }
  .parallel-col {
    border-top: 1.5px solid var(--ink);
    padding-top: 9px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  }
  .pc-head { display: flex; flex-direction: column; gap: 3px; }
  .pc-list { display: flex; flex-direction: column; gap: 7px; flex: 1; }
  .pc-winner { padding: 7px 0; border-bottom: 1px solid var(--rule); display: flex; flex-direction: column; gap: 3px; }
  .pc-winner:last-child { border-bottom: none; }
  .pc-top { display: flex; align-items: center; gap: 8px; }
  .pc-title { flex: 1; min-width: 0; }
  .pc-cite { margin: 0; font-size: var(--fs-body); line-height: var(--lh-compact); color: var(--body); }
  .pc-links { display: flex; align-items: center; gap: 3px; }

  .builder-section { border-top: 1.5px solid var(--ink); padding-top: 10px; display: flex; flex-direction: column; gap: 9px; }
  .builder-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; flex-wrap: wrap; }
  .builder-gallery { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  .builder-card { background: var(--surface); border-radius: var(--radius-md); padding: 10px 12px; display: flex; flex-direction: column; gap: 5px; min-width: 0; }
  .bc-head { display: flex; align-items: center; gap: 8px; }
  .bc-logo { width: 26px; height: 26px; border-radius: 4px; object-fit: cover; display: block; }
  .bc-title { flex: 1; min-width: 0; }
  .bc-stats { font-size: var(--fs-caption); line-height: var(--lh-compact); color: var(--muted); }
  .bc-cite { margin: 0; font-size: var(--fs-body); line-height: var(--lh-compact); color: var(--body); }

  /* ================= PAGE 16: CH08 EDITORIAL TRENDS + UNIFIED PLAYBOOK BAND + SPLIT CLOSING ================= */
  .trend-open-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px 24px;
    border-top: 1px solid var(--rule);
    padding-top: 12px;
  }
  .to-item { padding-bottom: 10px; border-bottom: 1px solid var(--rule); min-width: 0; }
  .to-item:nth-last-child(-n+2) { border-bottom: none; padding-bottom: 0; }
  .to-item h4 { font-family: var(--font-serif); font-size: var(--fs-subhead); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--ink); margin: 0 0 5px 0; display: flex; align-items: baseline; gap: 8px; }
  .to-item .t-num { font-family: var(--font-sans); font-size: var(--fs-caption); font-weight: var(--fw-bold); color: var(--accent-text); flex-shrink: 0; }
  .to-item p { margin: 2px 0; font-size: var(--fs-body); line-height: var(--lh-compact); color: var(--body); }

  .playbook-band {
    background: var(--surface);
    border-radius: var(--radius-md);
    padding: 14px 18px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .playbook-cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
  .pb-col { min-width: 0; }
  .pb-col:not(:last-child) { padding-right: 16px; border-right: 1px solid var(--rule); }
  .pb-col h4 { font-family: var(--font-serif); font-size: var(--fs-subhead); font-weight: var(--fw-bold); line-height: var(--lh-heading); color: var(--ink); margin: 0 0 4px 0; }
  .pb-col p { margin: 0; font-size: var(--fs-body); line-height: var(--lh-body); color: var(--body); }

  .closing-split {
    display: grid;
    grid-template-columns: 1.48fr 0.82fr;
    gap: 20px;
    border-top: 1.5px solid var(--ink);
    padding-top: 12px;
  }
  .closing-left ol { margin: 6px 0 0 0; padding-left: 18px; font-size: var(--fs-caption); line-height: var(--lh-body); color: var(--body); }
  .closing-left li { margin-bottom: 2px; }
  .closing-right {
    border-left: 1px solid var(--rule);
    padding-left: 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 8px;
  }
  .cr-meta { margin: 0; font-size: var(--fs-caption); line-height: var(--lh-body); color: var(--muted); }
  .cr-links { display: flex; flex-direction: column; gap: 3px; }
  .cr-credit { padding-top: 7px; border-top: 1px solid var(--rule); font-size: var(--fs-caption); font-weight: var(--fw-semibold); line-height: var(--lh-compact); color: var(--ink); }

  /* ================= RESPONSIVE BREAKPOINTS (SCREEN ONLY) ================= */
  @media screen and (max-width: 1320px) {
    .web-sidebar { display: none; }
    .mobile-nav { display: block; }
  }
  @media screen and (max-width: 820px) {
    .doc-wrap { margin: 0; gap: 12px; }
    .report-sheet { padding: 22px 18px; border-radius: 0; box-shadow: none; gap: 16px; }
    .cover-masthead { flex-direction: column; align-items: flex-start; gap: 6px; }
    .hairline-ribbon, .hairline-ribbon.cols-3, .exec-spread, .split-table-note,
    .hero-split, .hero-split.reverse, .cohort-split, .magazine-cols, .magazine-cols.cols-3,
    .magazine-cols.cols-4, .equation-band, .audit-bottom-split, .eng-hero,
    .gala-rubric-open, .gala-grid, .tech-quad-grid, .parallel-grid, .builder-gallery,
    .trend-open-grid, .playbook-cols, .closing-split, .tc-metrics,
    .eng-ledger-3, .pipeline-strip, .bc-access-row, .bc-meta-grid {
      grid-template-columns: minmax(0, 1fr);
    }
    .life-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .hr-cell, .exec-rail, .stage-rail, .mc-col:not(:last-child), .forensic-index,
    .pb-col:not(:last-child), .closing-right, .el-col:not(:last-child), .ps-step:not(:last-child), .bc-meta-cell {
      border-right: none;
      border-left: none;
      padding-left: 0;
      padding-right: 0;
      border-bottom: 1px solid var(--rule);
      padding-bottom: 10px;
    }
    .hr-cell:last-child, .closing-right, .bc-meta-cell:last-child { border-bottom: none; padding-bottom: 0; }
    .eq-op { text-align: left; }
    .podium-row { grid-template-columns: minmax(0, 1fr); gap: 8px; }
    .pr-score-col { justify-content: flex-start; }
    .pr-radar, .gc-radar { display: none; }
    .gc-body { grid-template-columns: minmax(0, 1fr); }
    .gc-repo { white-space: normal; overflow-wrap: anywhere; letter-spacing: 0; }
    .ga-head { flex-direction: column; align-items: flex-start; gap: 4px; }
    .ga-rule { text-align: left; max-width: none; }
    .ga-winner { flex-wrap: wrap; }
    .ga-actions { width: 100%; padding-left: 34px; margin-top: 2px; }
    .action-link { min-height: 44px; min-width: 48px; padding: 10px 12px; margin: 0; justify-content: center; }
    .cover-foot { flex-direction: column; gap: 4px; }
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    * { transition: none !important; animation: none !important; }
  }

  /* ================= A4 PRINT SYSTEM (16 BESPOKE FULL-CANVAS SHEETS) ================= */
  @page {
    size: A4;
    margin: 0;
    background: #FFFFFF;
  }
  @media print {
    :root {
      /* True Apple A4 Reading Scale — STRICTLY 5 FONT SIZE TIERS */
      --fs-display: 40pt;
      --fs-title: 18pt;
      --fs-subhead: 11pt;
      --fs-body: 9.2pt;
      --fs-caption: 7.7pt;
      --lh-display: 1.08;
      --lh-heading: 1.24;
      --lh-body: 1.52;
      --lh-compact: 1.35;
    }
    html, body { background: #FFFFFF; }
    .web-sidebar, .mobile-nav { display: none !important; }
    .doc-wrap { max-width: none; margin: 0; gap: 0; }
    .report-sheet {
      width: 210mm;
      height: 296.5mm;
      padding: 12mm 13mm 15mm 13mm;
      border-radius: 0;
      box-shadow: none;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      gap: 12px;
      overflow: hidden;
      page-break-after: always;
      break-after: page;
    }
    .report-sheet:last-of-type { page-break-after: auto; break-after: auto; }

    /* Print Formal Front Cover & Dedicated Back Cover (Zero Running Footer, Full Architectural Margins) */
    .report-sheet.cover { padding: 18mm 17mm 16mm 17mm; justify-content: space-between; gap: 0; }
    .cover-masthead { padding-bottom: 10px; }
    .cover-hero { padding-top: 20mm; gap: 13px; }
    .cover-horizon { margin: auto 0; padding: 8mm 0; gap: 6px; }
    .cover-lower-anchor { display: flex; flex-direction: column; gap: 14px; }
    .hairline-ribbon { padding: 13px 0; }

    .report-sheet.back-cover { padding: 18mm 17mm 16mm 17mm; justify-content: space-between; gap: 0; }
    .bc-top-bar { padding-bottom: 10px; }
    .bc-center { padding: 15mm 0 6mm 0; gap: 20px; }
    .bc-access-row { padding: 14px 0; }
    .bc-follow-row { padding: 12px 16px; }
    .bc-lower-anchor { gap: 14px; }
    .bc-meta-grid { padding: 12px 0; }
    .bc-colophon { gap: 9px; }

    /* Print Inner Refinement */
    .ch-title { padding-bottom: 6px; }
    .sheet-running-head { padding-bottom: 5px; }
    .exec-spread { gap: 16px; }
    .exec-rail { gap: 10px; padding-right: 14px; }
    .toc-item { padding: 3.5px 0; }
    .exec-mini-stats { padding: 10px 12px; gap: 8px; }
    .ems-item { padding-bottom: 6px; }
    .finding-row { padding: 5.5px 0; }
    .table-scroll { overflow: visible; }
    table.data th { padding: 5.5px 7px; }
    table.data td { padding: 5px 7px; }
    .note-bar { padding: 8.5px 12px; }
    .split-table-note { gap: 14px; }
    .cohort-split { gap: 14px; }
    .stage-rail { gap: 8px; padding-left: 12px; }
    .magazine-cols { gap: 16px; padding-top: 9px; }
    .mc-col:not(:last-child) { padding-right: 12px; }
    .equation-band { padding: 11px 15px; }
    .audit-bottom-split { gap: 14px; }
    .eng-hero { padding: 11px 15px; gap: 16px; }
    .baseline-strip { padding: 8.5px 12px; }
    .baseline-steps { gap: 3px; }
    .step-pill { padding: 1.5px 4px; }
    .action-link { min-height: auto; padding: 0; margin: 0; }

    /* Print Natural-Scale Vector Charts */
    .fig img.p-h58 { max-height: 58mm; }
    .fig img.p-h64 { max-height: 64mm; }
    .fig img.p-h68 { max-height: 68mm; }
    .fig img.p-h72 { max-height: 72mm; }
    .fig img.p-h78 { max-height: 78mm; }
    .fig img.p-h84 { max-height: 84mm; }
    .fig img.p-h90 { max-height: 90mm; }
    .fig img.p-h94 { max-height: 94mm; }
    .fig img.p-h98 { max-height: 98mm; }
    .fig img.p-h102 { max-height: 102mm; }
    .fig img.p-h108 { max-height: 108mm; }

    /* Print Per-Page Calibrated Rhythm (Every Page 93%–98% Fill, Zero Clipping) */
    .sheet-ch2a { gap: 15px; }
    .sheet-ch2a table.data td { padding: 6.5px 7px; }
    .sheet-ch2a .life-module { padding-top: 11px; gap: 9px; }
    .sheet-ch2b { gap: 15px; }
    .sheet-ch4b { gap: 15px; }
    .sheet-ch4b table.data td { padding: 6.5px 7px; }
    .sheet-ch5 { gap: 16px; }
    .sheet-ch5 .eng-hero { padding: 14px 16px; }
    .sheet-ch5 .eng-ledger-3 { padding: 11px 0 4px 0; }
    .sheet-ch5 .el-row { padding: 4px 0; }
    .sheet-ch5 .magazine-cols { padding-top: 12px; }
    .sheet-ch5 .baseline-strip { padding: 11px 14px; }

    /* Print Chapter 7 Proportions */
    .sheet-podium { gap: 10px; }
    .gala-rubric-open { padding-bottom: 6px; gap: 14px; }
    .podium-stack { gap: 8.5px; }
    .podium-row { padding: 9px 12px; gap: 10px; }
    .pr-logo { width: 28px; height: 28px; }
    .gala-grid { gap: 10px; }
    .gala-card { padding: 10.5px 12px; }
    .gc-head { padding-bottom: 6px; gap: 6px; }
    .gc-rank { width: 20px; height: 20px; }
    .gc-logo { width: 23px; height: 23px; }
    .gc-body { padding-top: 6px; gap: 6px; grid-template-columns: minmax(0, 1fr) 70px; }
    .gc-kpis { margin-bottom: 3.5px; gap: 10px; }
    .gc-citation { margin-bottom: 2.5px; }
    .gc-evidence { margin-bottom: 3px; }
    .top10-companion { padding-top: 9px; gap: 9px; }
    .sheet-tech { gap: 9px; }
    .tech-quad-grid { gap: 10px 16px; }
    .tech-quad { padding-top: 6px; gap: 6px; }
    .tq-winners { gap: 6px; }
    .tq-winner { padding: 7px 10px; gap: 3px; }
    .tq-foot { padding-top: 3px; }
    .sheet-discovery { gap: 4.5px; }
    .ga-stack { gap: 3.5px; }
    .ga-block { padding-top: 3px; }
    .ga-head { padding-bottom: 2px; }
    .ga-winner { padding: 2px 2px; gap: 7px; }
    .ga-logo { width: 17px; height: 17px; }
    .ga-noms { margin-top: 1px; padding: 2px 7px; gap: 2px 9px; }
    .sheet-parallel { gap: 7px; }
    .parallel-grid { gap: 14px; }
    .parallel-col { padding-top: 5px; gap: 4.5px; }
    .pc-list { gap: 3.5px; }
    .pc-winner { padding: 4px 0; gap: 1.5px; }
    .builder-section { padding-top: 5.5px; gap: 5px; }
    .builder-gallery { gap: 9px; }
    .builder-card { padding: 7px 10px; gap: 3px; }
    .bc-logo { width: 22px; height: 22px; }

    /* Print Chapter 8 (Uncluttered Full Spread) */
    .sheet-ch8 { gap: 16px; }
    .trend-open-grid { gap: 13px 20px; padding-top: 10px; }
    .to-item { padding-bottom: 10px; }
    .playbook-band { padding: 13px 16px; gap: 8px; }
    .playbook-cols { gap: 14px; }
    .pb-col:not(:last-child) { padding-right: 12px; }
    .pipeline-strip { padding: 11px 15px; }
    .appendix-full { padding-top: 11px; gap: 8px; }
    .appendix-freeze { padding: 9px 13px; }
    .sheet-end { margin-top: 2px; }
  }
</style>
</head>
<body>
<nav class="web-sidebar" aria-label="报告目录">
  <div class="sb-brand"><img src="${dshMarketProUri}" alt=""/><span>2026 DSH 年报</span></div>
  <a href="#exec">00 摘要</a>
  <a href="#ch1">01 宿主本体复盘</a>
  <a href="#ch2">02 增长波形与留存</a>
  <a href="#ch3">03 作息与造轮子文化</a>
  <a href="#ch4">04 分类、幂律与防刷</a>
  <a href="#ch5">05 工程与兼容成本</a>
  <a href="#ch6">06 排除层与生态治理</a>
  <a href="#ch7">07 年度评选与大赏</a>
  <a href="#ch8">08 2027 趋势与建议</a>
  <a href="#appendix">附录 方法论与复现</a>
</nav>

<details class="mobile-nav">
  <summary>
    <span class="mn-brand"><img src="${dshMarketProUri}" alt=""/>2026 DSH 生态年度报告</span>
    <span class="mn-toggle">目录 ▾</span>
  </summary>
  <nav class="mn-links" aria-label="移动端报告目录">
    <a href="#exec">00 摘要</a>
    <a href="#ch1">01 宿主本体复盘</a>
    <a href="#ch2">02 增长波形与留存</a>
    <a href="#ch3">03 作息与造轮子文化</a>
    <a href="#ch4">04 分类、幂律与防刷</a>
    <a href="#ch5">05 工程与兼容成本</a>
    <a href="#ch6">06 排除层与生态治理</a>
    <a href="#ch7">07 年度评选与大赏</a>
    <a href="#ch8">08 2027 趋势与建议</a>
    <a href="#appendix">附录 方法论与复现</a>
  </nav>
</details>

<main class="doc-wrap">
  <!-- ================= SHEET 01: FORMAL MINIMALIST MONOGRAPH COVER ================= -->
  <header class="report-sheet cover">
    <div class="cover-masthead">
      <div class="brand-lockup">
        <img src="${dshMarketProUri}" alt="DSH Market Pro"/>
        <div class="b-name">DSH Market Pro Research</div>
      </div>
      <div class="edition-mark">2026 年度报告 · 2027 年 1 月发布</div>
    </div>

    <div class="cover-hero">
      <div class="cover-dsh-lockup">
        <img class="dsh-main-logo" src="${dshLogoCleanUri || dshIconUri}" alt="DeepSeek Harness Official Logo"/>
        <span class="cover-dsh-sep" aria-hidden="true"></span>
        <span class="cover-dsh-label">DeepSeek Harness 开源生态</span>
      </div>
      <h1 class="cover-title">2026 DSH 生态年度报告</h1>
      <div class="cover-accent-rule" aria-hidden="true"></div>
      <p class="cover-lead-line">DeepSeek Harness 首年发展回顾、生态治理与年度评选</p>
      <p class="cover-subtitle">基于 awesome-dsh-plugin-pro 全年每日收录与审核记录，结合 deepseek-ai/deepseek-harness 官方仓库、GitHub、npm 及 npmmirror 公开数据独立编制。</p>
    </div>

    <div class="cover-horizon">
      <div class="cover-horizon-head">
        <span class="ch-legend">
          <span class="ch-leg-item"><i class="ch-leg-sw slate" aria-hidden="true"></i>官方仓库周提交（全年）</span>
          <span class="ch-leg-item"><i class="ch-leg-sw blue" aria-hidden="true"></i>社区每日新增插件（首发日起）</span>
        </span>
        <span>2026.06.10 — 2026.12.31</span>
      </div>
      ${coverPulseSvg}
    </div>

    <div class="cover-lower-anchor">
      <div class="hairline-ribbon">
        <div class="hr-cell">
          <div class="hr-k">官方仓库 Stars</div>
          <div class="hr-v">${fmt(h.official_stars)}</div>
          <div class="hr-s">${fmt(h.official_commits)} 次提交 · ${h.official_releases} 个版本</div>
        </div>
        <div class="hr-cell">
          <div class="hr-k">已核实插件仓库</div>
          <div class="hr-v">${fmt(h.verified_catalog_repos)}</div>
          <div class="hr-s">扫描 ${fmt(h.raw_topic_repos)} 仓 · ${h.active_unarchived_pct}% 活跃</div>
        </div>
        <div class="hr-cell">
          <div class="hr-k">独立开发者与组织</div>
          <div class="hr-v">${fmt(h.unique_authors)}</div>
          <div class="hr-s">多插件占 ${bc.multi_plugin_authors_pct}% · 人均 ${bc.avg_repos_per_author} 个</div>
        </div>
        <div class="hr-cell">
          <div class="hr-k">社区有效周下载量</div>
          <div class="hr-v">${fmtM(h.clean_weekly_community_downloads)}</div>
          <div class="hr-s">已剔除 ${totalRemovedPct}% 异常刷量</div>
        </div>
      </div>

      <div class="cover-foot">
        <span>社区独立研究 · 数据截至 2026-12-31</span>
        <span>2027-01-01 发布 · © 2026–2027 <a class="action-link x-link" href="https://x.com/bruc3van">${xLogoSvg}@bruc3van</a></span>
      </div>
    </div>
  </header>

  <!-- ================= SHEET 02: ASYMMETRIC MAGAZINE EXEC SUMMARY ================= -->
  <section id="exec" class="report-sheet">
    <h2 class="ch-title"><span class="ch-idx">00</span><span>摘要：141 天内突破 4 万个插件与双层产品生态</span></h2>

    <div class="exec-spread">
      <aside class="exec-rail">
        <div class="exec-toc">
          <div class="toc-item"><span class="tn">01</span><span>宿主本体复盘与版本牵引</span></div>
          <div class="toc-item"><span class="tn">02</span><span>增长波形与分群维护留存</span></div>
          <div class="toc-item"><span class="tn">03</span><span>作息节律、造轮子与双语</span></div>
          <div class="toc-item"><span class="tn">04</span><span>分类、幂律与 NPM 防刷</span></div>
          <div class="toc-item"><span class="tn">05</span><span>工程成熟度与兼容成本</span></div>
          <div class="toc-item"><span class="tn">06</span><span>被排除层与信噪比治理</span></div>
          <div class="toc-item"><span class="tn">07</span><span>年度评选与 13 项大赏</span></div>
          <div class="toc-item"><span class="tn">08</span><span>2027 趋势、建议与复现</span></div>
        </div>
        <div class="exec-mini-stats">
          <div class="ems-item"><div class="k">官方 @deepseek-ai/dsh 下载</div><div class="v">${fmtM(h.official_combined_downloads)}</div><div class="s">镜像占比 ${oh.npm_package.mirror_share_pct}%</div></div>
          <div class="ems-item"><div class="k">可直装仓 / 发现页索引</div><div class="v">${fmt(h.installable_repos)} / ${fmt(h.discovery_index_plugins)}</div><div class="s">直装率 ${h.installable_pct}% · 精选 ${h.featured_plugins}</div></div>
          <div class="ems-item"><div class="k">治理排除与解耦总仓数</div><div class="v">${fmt(h.unique_excluded_or_decoupled_repos)}</div><div class="s">${deskShellCnt} 桌面壳 · ${nestedMktCnt} 市场 · ${topicSpamCnt} 蹭标签</div></div>
        </div>
      </aside>

      <div class="finding-list">
        ${executiveFindings.map((f) => `
          <div class="finding-row">
            <div class="fn">${f.num}</div>
            <div><h4>${esc(f.title)}</h4><p>${esc(f.body)}</p></div>
          </div>
        `).join('')}
      </div>
    </div>

    <figure class="fig sheet-end">
      <img class="p-h108" src="${chartDataUris.fig01}" alt="图 1：官方提交与社区建仓双轨共振时间轴"/>
      <figcaption>图 1：deepseek-ai/deepseek-harness 周度代码提交与全网核实原生插件日新建脉冲对照，虚线标示 5 个宿主里程碑发布节点。</figcaption>
    </figure>
  </section>

  <!-- ================= SHEET 03: CH01 HOST ANATOMY (SIDE-BY-SIDE TABLE + COMMENTARY) ================= -->
  <section id="ch1" class="report-sheet">
    <h2 class="ch-title"><span class="ch-idx">01</span><span>宿主本体复盘：64 天冲刺奠基与高频版本对生态的牵引</span></h2>

    <div class="hairline-ribbon">
      <div class="hr-cell"><div class="hr-k">内部研发期提交</div><div class="hr-v">${fmt(oh.commits_summary.pre_release_commits)}</div><div class="hr-s">峰值周 ${fmt(oh.commits_summary.peak_week.total)} 次</div></div>
      <div class="hr-cell"><div class="hr-k">公开发布后提交</div><div class="hr-v">${fmt(oh.commits_summary.post_release_commits)}</div><div class="hr-s">每 ${oh.releases_summary.avg_interval_days} 天发布一版</div></div>
      <div class="hr-cell"><div class="hr-k">@deepseek-ai/dsh 下载</div><div class="hr-v teal">${fmtWan(oh.npm_package.combined_total)}</div><div class="hr-s">${oh.npm_package.version_count} 版本 · 镜像 ${oh.npm_package.mirror_share_pct}%</div></div>
      <div class="hr-cell"><div class="hr-k">v0.2.1 发布 7 日增幅</div><div class="hr-v accent">+${rel021Lift}%</div><div class="hr-s">日均新建 ${rel021.avg_daily_before_7d} → ${rel021.avg_daily_after_7d}</div></div>
    </div>

    <figure class="fig">
      <img class="p-h68" src="${chartDataUris.fig02}" alt="图 2：官方宿主双通道下载量与核心团队贡献集中度"/>
      <figcaption>图 2：@deepseek-ai/dsh 月度 npm 主站与 npmmirror 双通道下载量及 ${oh.contributors.total_count} 名贡献者提交集中度。</figcaption>
    </figure>

    <h3 class="sub">1.1 里程碑版本对社区新建速率的拉动实测</h3>
    <div class="split-table-note">
      <div class="table-scroll">
        <table class="data">
          <thead><tr><th>官方版本标签</th><th class="c">日期</th><th class="r">前7日均</th><th class="r">当日</th><th class="r">后7日均</th><th class="r">增幅</th></tr></thead>
          <tbody>${milestoneRowsHtml}</tbody>
        </table>
      </div>
      <div class="stn-side">
        <p><code>deepseek-ai/deepseek-harness</code> 自 <code>2026-06-10</code> 启动 64 天密集开发；公开后由 ${oh.contributors.total_count} 名贡献者（前 10 人占 ${oh.contributors.top10_share_pct}%）以平均 ${oh.releases_summary.avg_interval_days} 天/版的节奏牵引供给扩张。</p>
        <div class="note-bar"><strong>实证峰值：</strong><code>dsh-v0.2.2-rc.1</code> 引入原生凭据库当日录得 ${fmt(oh.releases_summary.milestones[2].same_day_creations)} 个新建仓，创 11 月单日新高。</div>
      </div>
    </div>

    <figure class="fig sheet-end">
      <img class="p-h78" src="${chartDataUris.fig03}" alt="图 3：DSH 生态四层架构示意图"/>
      <figcaption>图 3：以官方宿主内核为底座的 DSH 四层生态结构（原生插件、跨端独立载体、跨生态桥接与治理分发）。</figcaption>
    </figure>
  </section>

  <!-- ================= SHEET 04: CH02 PART 1 (HERO STATEMENT + TABLE/TIMELINE SPLIT) ================= -->
  <section id="ch2" class="report-sheet sheet-ch2a">
    <h2 class="ch-title"><span class="ch-idx">02</span><span>生态增长波形、开发者结构与分群维护留存</span></h2>

    <div class="hero-split">
      <div>
        <p>全生态 141 天共诞生 <strong>${fmt(gt.native_2026_repos)} 个</strong>原生插件仓（另有 ${gt.legacy_pre_launch_repos} 个既有老仓接入），整体呈 8 月首发爆发、9 月消化回落、10–11 月二次扩张与 12 月收敛的四阶段双峰形态。虽然全量仓中有 <strong>${bc.lifespan_buckets.lt_1h.pct}%</strong> 生命周期不足 1 小时（&lt;24h 占 ${lt24hPct}%），但按立项月份拆解可见：9 月回落期立项仓库虽规模最小（${fmt(sepCohort.total)} 仓），长期维护留存率却显著反超 8 月首波。</p>
      </div>
      <div class="monument-stat teal">
        <div class="ms-val">${sepCohort.gte_30d_pct}% vs ${augCohort.gte_30d_pct}%</div>
        <div class="ms-lbl">9 月与 8 月分群 30 天维护留存对比</div>
        <p class="ms-cap">9 月理性期领先 8 月首波 ${sepAugDiff} 个百分点，12 月仍活跃率达 ${sepCohort.pushed_dec_pct}%。</p>
      </div>
    </div>

    <figure class="fig">
      <img class="p-h98" src="${chartDataUris.fig04}" alt="图 4：月度新建波形与累计快照曲线"/>
      <figcaption>图 4：2026-08 至 12 月原生插件月度新建四阶段波形，叠加 ${snapCount} 个 Git 快照日记录的累计核实仓曲线。</figcaption>
    </figure>

    <h3 class="sub">2.1 分群（Cohort）留存矩阵与四阶段波形拆解</h3>
    <div class="cohort-split">
      <div class="table-scroll">
        <table class="data">
          <thead><tr><th>分群</th><th class="r">立项仓</th><th class="r">&lt;1h</th><th class="r">&lt;24h</th><th class="r">≥30d</th><th class="r">≥60d</th><th class="r">12月活</th><th class="r">≥10★</th></tr></thead>
          <tbody>${cohortRowsHtml}</tbody>
        </table>
      </div>
      <div class="stage-rail">
        <div class="stage-step">
          <div class="st-k">阶段一 · 首发脉冲</div>
          <div class="st-v">8 月 ${fmt(augCohort.total)} 仓</div>
          <p>&lt;24h 结束达 ${augCohort.lt_24h_pct}%，但孕育了最高比例的 ≥10★ 早期标杆（${augCohort.stars_10_pct}%）。</p>
        </div>
        <div class="stage-step teal">
          <div class="st-k">阶段二 · 质量拐点</div>
          <div class="st-v">9 月留存 ${sepCohort.gte_30d_pct}%</div>
          <p>&lt;1h 短命仓骤降至 ${sepCohort.lt_1h_pct}%，60 天维护留存 ${sepCohort.gte_60d_pct}% 居全年之首。</p>
        </div>
        <div class="stage-step amber">
          <div class="st-k">阶段三–四 · 扩张与收敛</div>
          <div class="st-v">10–11 月 ${fmt(octNovTotal)} 仓</div>
          <p>随发现页与凭据库开放再创新高，12 月收敛至 ${fmt(decCohort.total)} 仓进入提质期。</p>
        </div>
      </div>
    </div>

    <div class="life-module">
      <h3 class="sub">2.2 全生态 40,110 核实仓生命周期六档实测分布（pushed_at − created_at）</h3>
      <div class="life-bar" role="img" aria-label="生命周期六档占比">
        <span style="width:${bc.lifespan_buckets.lt_1h.pct}%;background:#DC2626;"></span>
        <span style="width:${bc.lifespan_buckets.h1_to_24h.pct}%;background:#F97316;"></span>
        <span style="width:${bc.lifespan_buckets.d1_to_7d.pct}%;background:#D97706;"></span>
        <span style="width:${bc.lifespan_buckets.d7_to_30d.pct}%;background:#3B82F6;"></span>
        <span style="width:${bc.lifespan_buckets.d30_to_60d.pct}%;background:#0D9488;"></span>
        <span style="width:${bc.lifespan_buckets.gte_60d.pct}%;background:#0F766E;"></span>
      </div>
      <div class="life-grid">
        <div class="lg-item"><div class="lg-k">&lt;1 小时</div><div class="lg-v">${bc.lifespan_buckets.lt_1h.pct}%</div><div class="lg-c">${fmt(bc.lifespan_buckets.lt_1h.count)} 仓</div></div>
        <div class="lg-item"><div class="lg-k">1–24 小时</div><div class="lg-v">${bc.lifespan_buckets.h1_to_24h.pct}%</div><div class="lg-c">${fmt(bc.lifespan_buckets.h1_to_24h.count)} 仓</div></div>
        <div class="lg-item"><div class="lg-k">1–7 天</div><div class="lg-v">${bc.lifespan_buckets.d1_to_7d.pct}%</div><div class="lg-c">${fmt(bc.lifespan_buckets.d1_to_7d.count)} 仓</div></div>
        <div class="lg-item"><div class="lg-k">7–30 天</div><div class="lg-v">${bc.lifespan_buckets.d7_to_30d.pct}%</div><div class="lg-c">${fmt(bc.lifespan_buckets.d7_to_30d.count)} 仓</div></div>
        <div class="lg-item"><div class="lg-k">30–60 天</div><div class="lg-v">${bc.lifespan_buckets.d30_to_60d.pct}%</div><div class="lg-c">${fmt(bc.lifespan_buckets.d30_to_60d.count)} 仓</div></div>
        <div class="lg-item"><div class="lg-k">≥60 天持续</div><div class="lg-v">${bc.lifespan_buckets.gte_60d.pct}%</div><div class="lg-c">${fmt(bc.lifespan_buckets.gte_60d.count)} 仓</div></div>
      </div>
    </div>

    <div class="note-bar">
      <strong>分群拐点结论：</strong>9 月回落期验证了生态从「情绪尝鲜」向「理性工程」的首次跃迁；10–11 月二次扩张证明宿主开放底层边界是高质量供给的主引擎；12 月虽总量收敛，但年末仍诞生白板导师 <code>dsh-Grind</code>（12-25 立项，6 天 812★ / 6,319 周下载）等面向具体学习与创作场景的破圈新作。
    </div>
  </section>

  <!-- ================= SHEET 05: CH02 PART 2 (VISUAL ESSAY: TWO ANNOTATED FEATURE CHARTS) ================= -->
  <section class="report-sheet sheet-ch2b">
    <div class="sheet-running-head">
      <h3 class="srh-title"><span class="ch-idx">02</span><span>分群留存热力图与开发者跨品类迁移结构</span></h3>
      <span class="gala-folio">增长与留存 · 续</span>
    </div>

    <p class="track-thesis">在全部 ${fmt(bc.unique_authors)} 名独立开发者中，有 ${fmt(bc.multi_plugin_authors)} 位多插件作者（${bc.multi_plugin_authors_pct}%）发布了 2 个及以上插件，其中 <strong>${bc.multi_category_among_multi_plugin_pct}%</strong> 跨越了多个功能分类，推动生态从早期尝鲜走向多场景深耕。</p>

    <figure class="fig">
      <img class="p-h102" src="${chartDataUris.fig05}" alt="图 5：Cohort 留存热力矩阵"/>
      <figcaption>图 5：9 月回落期（突出行）的 30 天持续维护率（${sepCohort.gte_30d_pct}%）与 60 天留存率（${sepCohort.gte_60d_pct}%）均为全周期最高。</figcaption>
    </figure>

    <h3 class="sub">2.3 独立作者产出分层与跨品类迁徙路径</h3>
    <figure class="fig">
      <img class="p-h102" src="${chartDataUris.fig06}" alt="图 6：作者产出金字塔与跨品类迁徙"/>
      <figcaption>图 6：独立作者产出分布（左）及 ${fmt(bc.multi_plugin_authors)} 名多插件作者的前 6 条跨品类迁徙流向（右）。</figcaption>
    </figure>

    <div class="magazine-cols cols-3 sheet-end">
      <div class="mc-col">
        <div class="mc-k">长尾底座 · 单项目作者</div>
        <h4>${fmt(bc.author_tiers['1'])} 人（76.0%）</h4>
        <p class="compact">人均产出 ${bc.avg_repos_per_author} 仓，超四分之三以解决单个个人痛点切入，构成生态广度基座。</p>
      </div>
      <div class="mc-col">
        <div class="mc-k teal">中坚力量 · 多插件作者</div>
        <h4>${fmt(bc.multi_plugin_authors)} 人（${bc.multi_plugin_authors_pct}%）</h4>
        <p class="compact">2–4 仓作者 ${fmt(bc.author_tiers['2_to_4'])} 人、5–9 仓 ${fmt(bc.author_tiers['5_to_9'])} 人，10+ 仓高产作者达 ${fmt(bc.author_tiers['10_plus'])} 人。</p>
      </div>
      <div class="mc-col">
        <div class="mc-k amber">跨界演进 · UI ↔ Agent 主轴</div>
        <h4>${bc.multi_category_among_multi_plugin_pct}% 跨品类迁徙</h4>
        <p class="compact">首仓从界面与体验起步向 Agent 工作流拓展达 ${bc.top_category_migrations[0]?.authors || 465} 人，反向迁徙达 ${bc.top_category_migrations[1]?.authors || 369} 人。</p>
      </div>
    </div>

    <div class="note-bar blue">
      <strong>高产作者样本实证：</strong>开源组织 <code>omdsh-dev</code> 跨 10 大品类维护 81 仓（累计 11,375★、30 天留存 58.0%）；个人高产作者 <code>perrylink</code> 跨 10 大品类维护 248 仓（累计 2,903★、30 天留存 73.4%），<code>dddmuc</code>（19 仓、3,410★）与 <code>michengai</code>（13 仓、2,431★）均保持 100% 的 30 天持续维护率。
    </div>
  </section>

  <!-- ================= SHEET 06: CH03 CULTURAL FEATURE STORY (REVERSED HERO + MAGAZINE COLUMNS) ================= -->
  <section id="ch3" class="report-sheet">
    <h2 class="ch-title"><span class="ch-idx">03</span><span>生态横截面：夜间生物钟、造轮子指数与双语外衣</span></h2>

    <div class="hero-split reverse">
      <div class="monument-stat">
        <div class="ms-val">23:00 · 周五</div>
        <div class="ms-lbl">东八区（UTC+8）建仓峰值节律</div>
        <p class="ms-cap">单时段峰值 ${fmt(cu.community_by_hour_cst[23])} 仓，周五累计 ${fmt(cu.community_by_dow_cst[5])} 仓（较周二高 ${friLiftPct}%）。</p>
      </div>
      <div>
        <p>将社区原生插件创建时间换算至东八区（UTC+8）后，夜间 22:00–23:00 构成全天创作最高峰，清晨 5:00–6:00 落入谷底，呈现典型的东八区业余与夜间创作曲线。关键词聚类进一步揭示，<strong>上下文治理（${fmt(wCtx.count)} 仓）</strong>与<strong>多模型路由（${fmt(wRouter.count)} 仓）</strong>是社区重复造轮子最密集的两大宿主早期空白域。</p>
      </div>
    </div>

    <figure class="fig">
      <img class="p-h72" src="${chartDataUris.fig07}" alt="图 7：东八区 24 小时生物钟与星期节律"/>
      <figcaption>图 7：官方提交与社区建仓的东八区 24 小时归一化分布对照（左）与社区按星期建仓分布（右）。</figcaption>
    </figure>

    <figure class="fig">
      <img class="p-h90" src="${chartDataUris.fig08}" alt="图 8：16 大痛点与亚文化造轮子指数"/>
      <figcaption>图 8：关键词聚类统计的 16 大高频主题规模——上下文治理（${fmt(wCtx.count)}）与多模型路由（${fmt(wRouter.count)}）位列生产力痛点前二，桌面宠物/大肥鱼与主题美化构成显著社区亚文化。</figcaption>
    </figure>

    <div class="magazine-cols sheet-end">
      <div class="mc-col">
        <h4>东八区开发者的「双语外衣」</h4>
        <p>生物钟与 19%+ 镜像占比印证华语开发者构成核心主力，但仓库简介中纯英文占 <strong>${cu.naming_and_language.en_only_description_pct}%</strong>、含中文占 ${cu.naming_and_language.zh_description_pct}%，${cu.naming_and_language.has_dsh_in_name_pct}% 仓库名显式包含 <code>dsh</code>，反映面向全球受众与 AI 辅助文档生成的双重特征。</p>
      </div>
      <div class="mc-col">
        <h4>既有成熟开源项目的跨生态迁徙</h4>
        <p>共有 <strong>${gt.legacy_pre_launch_repos} 个</strong>早于 2026-08-13 的成熟项目（含 <code>tw93/Mole</code>、<code>Tencent/BrowserSkill</code>、<code>zilliztech/memsearch</code>、<code>liustack/modlens</code> 等）补打标签并发布原生 DSH 插件，将 DSH 视为新一代 Agent 入口层。</p>
      </div>
    </div>
  </section>

  <!-- ================= SHEET 07: CH04 PART 1 (DATA JOURNALISM SPREAD) ================= -->
  <section id="ch4" class="report-sheet">
    <h2 class="ch-title"><span class="ch-idx">04</span><span>分类演进、注意力极端幂律与 NPM 五层防刷榜审计</span></h2>

    <div class="hairline-ribbon">
      <div class="hr-cell"><div class="hr-k">前三大品类合计占比</div><div class="hr-v accent">${top3CatPct}%</div><div class="hr-s">界面 · 工作流 · 开发工具</div></div>
      <div class="hr-cell"><div class="hr-k">Star 分布 Gini 系数</div><div class="hr-v red">${aa.stars.gini}</div><div class="hr-s">前 1% 集中 ${aa.stars.top_1_pct.share_pct}% Star</div></div>
      <div class="hr-cell"><div class="hr-k">低星高下载幕后组件</div><div class="hr-v teal">${aa.quadrants.counts.low_star_high_dl} 仓</div><div class="hr-s">&lt;100★ 且净周下载破 2,000</div></div>
      <div class="hr-cell"><div class="hr-k">防刷榜剥离噪音占比</div><div class="hr-v amber">${totalRemovedPct}%</div><div class="hr-s">覆盖 ${fmt(ns.total_packages_in_snapshot)} 包 · ${liveAuditedCount} 重点取证</div></div>
    </div>

    <h3 class="sub">4.1 十大功能分类与统一口径月度演变</h3>
    <figure class="fig">
      <img class="p-h78" src="${chartDataUris.fig09}" alt="图 9：十大功能分类全景与统一口径月度演变"/>
      <figcaption>图 9：年末 ${fmt(h.verified_catalog_repos)} 核实仓分类分布（左）及按 2026-11-19 重校口径回溯的前六大类月度迁移（右）。</figcaption>
    </figure>

    <h3 class="sub">4.2 注意力洛伦兹曲线与「关注度 × 净有效下载」四象限</h3>
    <figure class="fig">
      <img class="p-h84" src="${chartDataUris.fig10}" alt="图 10：Star 洛伦兹曲线与四象限散点图"/>
      <figcaption>图 10：Star 分布 Gini 系数达 ${aa.stars.gini}（${zeroStarPct}% 为 0 Star）；右侧散点揭示出 ${aa.quadrants.counts.low_star_high_dl} 款低星高下载幕后组件。</figcaption>
    </figure>

    <div class="magazine-cols cols-4 sheet-end">
      <div class="mc-col"><div class="mc-k">共识标杆</div><h4>${fmt(aa.quadrants.counts.high_star_high_dl)} 仓</h4><p class="compact">≥100★ 且净周下载 ≥2,000，构成年度 Top 10 核心供给。</p></div>
      <div class="mc-col"><div class="mc-k teal">隐形基础设施</div><h4>${fmt(aa.quadrants.counts.low_star_high_dl)} 仓</h4><p class="compact">&lt;100★ 却周下载破 2,000，实用价值远高于关注度。</p></div>
      <div class="mc-col"><div class="mc-k amber">高星低 npm 转化</div><h4>${fmt(aa.quadrants.counts.high_star_low_dl)} 仓</h4><p class="compact">多采用纯 Git 直装、跨端载体或尚未发布 npm 包。</p></div>
      <div class="mc-col"><div class="mc-k red">极值集中度</div><h4>前 0.1% 占 ${aa.stars.top_0_1_pct.share_pct}%</h4><p class="compact">仅 ${aa.stars.top_0_1_pct.count} 仓获 ${fmtWan(aa.stars.top_0_1_pct.stars)}★，${fmt(aa.stars.tiers.s_0)} 仓仍为 0★。</p></div>
    </div>
  </section>

  <!-- ================= SHEET 08: CH04 PART 2 (INVESTIGATIVE AUDIT DOSSIER + EQUATION BANNER) ================= -->
  <section class="report-sheet sheet-ch4b">
    <div class="sheet-running-head">
      <h3 class="srh-title"><span class="ch-idx">04</span><span>NPM 五层防刷榜审计与异常机制取证</span></h3>
      <span class="gala-folio">防刷榜审计 · 续</span>
    </div>

    <div class="equation-band">
      <div class="eq-node">
        <div class="eq-k">原始周下载表合计</div>
        <div class="eq-v">${fmtWan(ns.raw_table_total_downloads)}</div>
        <div class="eq-s">${fmt(ns.total_packages_in_snapshot)} 个快照包原始总计</div>
      </div>
      <div class="eq-op" aria-hidden="true">−</div>
      <div class="eq-node">
        <div class="eq-k">五层审计剥离噪音（-${totalRemovedPct}%）</div>
        <div class="eq-v red">${fmtWan(noiseRemovedTotal)}</div>
        <div class="eq-s">${ns.verdict_counts.suspected_spoof} 疑似刷榜 · ${ns.duplicate_hijack_repos_blocked} 误归属</div>
      </div>
      <div class="eq-op" aria-hidden="true">=</div>
      <div class="eq-node">
        <div class="eq-k">净有效社区周下载量</div>
        <div class="eq-v teal">${fmtWan(ns.clean_effective_weekly_downloads)}</div>
        <div class="eq-s">前 ${liveAuditedCount} 重点包 60 天实时验真</div>
      </div>
    </div>

    <figure class="fig">
      <img class="p-h98" src="${chartDataUris.fig11}" alt="图 11：NPM 五层防刷榜清洗瀑布图"/>
      <figcaption>图 11：五层防刷榜审计将原始 ${fmtWan(ns.raw_table_total_downloads)} 周下载收敛至 ${fmtWan(ns.clean_effective_weekly_downloads)} 净有效下载，拦截 ${ns.duplicate_hijack_repos_blocked} 例误归属并剔除 ${ns.verdict_counts.suspected_spoof} 个疑似刷榜包。</figcaption>
    </figure>

    <h3 class="sub">4.3 五层 NPM 防刷榜审计与典型异常机制取证</h3>
    <div class="table-scroll">
      <table class="data">
        <thead><tr><th style="width:22%">异常 / 校准层级</th><th style="width:22%">涉及规模</th><th class="r" style="width:14%">周下载处置</th><th>典型取证案例与判定依据</th></tr></thead>
        <tbody>
          <tr><td><strong>L1 历史扫包与镜像暴涨</strong></td><td>${ns.existing_layer1_npm_denoised_count} npm + ${ns.existing_layer1_mirror_denoised_count} mirror</td><td class="r">-${fmt(ns.existing_layer1_removed_downloads)}</td><td>对全历史旧版本均匀扫包与单边镜像瞬时脉冲执行自动截断。</td></tr>
          <tr><td><strong>L2 前置依赖误归属阻断</strong></td><td>${ns.duplicate_hijack_repos_blocked} 个下游仓</td><td class="r">消除重复计入</td><td>阻断下游仓因 README 引用上游命令而继承流量（如 <code>dsh-bili-upstream-proxy-patch</code> 误挂 <code>billion-context</code>）。</td></tr>
          <tr><td><strong>L3–5 疑似刷榜剔除</strong></td><td>${ns.verdict_counts.suspected_spoof} 包（2 个同步农场）</td><td class="r">-${fmt(ns.spoof_excluded_weekly_downloads)}</td><td><code>drscrewdriver/*</code>、<code>data-ai-platform/*</code> 多包同步高平台；<code>dsh-vibe-study</code> 5.68 万/周机械平顶（CV &lt; 0.08）；<code>dsh-explore</code> 15 天 79★/1 Fork/10.3 万下载且镜像仅 0.6%。</td></tr>
          <tr><td><strong>L5 非恶意放大与不对称</strong></td><td>${ns.verdict_counts.asymmetry_capped} 封顶 + 1 版本放大</td><td class="r">-${fmt(ns.asymmetry_and_amplification_trimmed_downloads)}</td><td><code>billion-context</code>（13,181 版本触发爬虫放大）按前 3 主版本净值 26.0 万/周计分；<code>dsh-mobile-plugin</code>、<code>dsh-remote</code> 按镜像锚定保守折算，不作恶意指控。</td></tr>
        </tbody>
      </table>
    </div>

    <div class="audit-bottom-split sheet-end">
      <div class="note-bar red">
        <strong>审计原则总结：</strong>本报告将「疑似刷榜剔除」与「非恶意放大折算」严格区分——仅对命中多维异常特征（低星高平台、同步农场、扫包阶跃或极低镜像比叠加异常建仓速度）的 ${ns.verdict_counts.suspected_spoof} 个包执行剔除；对具备真实高星与社区共识但在统计层面受版本号数量或单日脉冲影响的头部项目，保留其参评资格并按清洗后净有效下载量计分。
      </div>
      <div class="forensic-index">
        <div class="fi-item"><strong>同步农场（2 组）：</strong>多包同日拉平曲线直接取消年度参评资格。</div>
        <div class="fi-item"><strong>镜像断崖（0.6%）：</strong>15 天短龄高下载包缺乏双通道协同触发拦截。</div>
        <div class="fi-item"><strong>版本号放大锚定：</strong><code>billion-context</code> 按前 3 主版本客观计分，不作恶意指控。</div>
      </div>
    </div>
  </section>

  <!-- ================= SHEET 09: CH05 ENGINEERING BLUEPRINT (CSS PROPORTION METER + OPEN COLUMNS) ================= -->
  <section id="ch5" class="report-sheet sheet-ch5">
    <h2 class="ch-title"><span class="ch-idx">05</span><span>工程成熟度、分发鸿沟与宿主高频迭代的兼容成本</span></h2>

    <div class="eng-hero">
      <div class="eng-meter">
        <div class="em-top">
          <span class="em-val">${ec.installability.installable_pct}%</span>
          <span class="em-sub">全网核实仓直装率（较 11 月末 +21.3pt）</span>
        </div>
        <div class="prop-bar" role="img" aria-label="直装来源结构：作者原生 45.1%，目录回填 29.4%，暂缺映射 25.5%">
          <div class="pb-seg-1" style="width:${readmeVerifiedPct}%;"></div>
          <div class="pb-seg-2" style="width:${fallbackSharePct}%;"></div>
          <div class="pb-seg-3" style="width:${ec.installability.unmapped.pct}%;"></div>
        </div>
        <div class="pb-legend">
          <span><i class="pb-dot" style="background:var(--teal);"></i>作者原生 ${readmeVerifiedPct}%（${fmt(ec.installability.by_verification_status['readme-verified'])}）</span>
          <span><i class="pb-dot" style="background:var(--accent);"></i>目录回填 ${fallbackSharePct}%（${fmt(ec.installability.by_verification_status['repo-fallback'])}）</span>
          <span><i class="pb-dot" style="background:rgba(15,23,42,0.22);"></i>缺映射 ${ec.installability.unmapped.pct}%</span>
        </div>
      </div>
      <div class="monument-stat amber">
        <div class="ms-val">${diagMap.compatibility_version_added || 0} 次兼容回退</div>
        <div class="ms-lbl">宿主 0.x 高频迭代的隐性兼容成本</div>
        <p class="ms-cap">跨 8 个基线宿主版本构建实测累计触发；同时 JS/TS 占 ${jstsPct}%、MIT 占 ${mitLic.share_pct}%，仍有 ${noneLic.share_pct}% 仓无开源协议。</p>
      </div>
    </div>

    <figure class="fig">
      <img class="p-h108" src="${chartDataUris.fig12}" alt="图 12：直装来源拆分与发现页诊断分布"/>
      <figcaption>图 12：核实仓直装来源结构与开发栈（左），以及官方发现页构建实测诊断事件分布（右）。</figcaption>
    </figure>

    <div class="eng-ledger-3">
      <div class="el-col">
        <h4>Top 5 主力编程语言</h4>
        ${ec.top_languages.slice(0, 5).map((l) => `<div class="el-row"><span>${esc(l.language)}</span><strong>${l.share_pct}%（${fmt(l.count)}）</strong></div>`).join('')}
      </div>
      <div class="el-col">
        <h4>Top 5 开源许可证</h4>
        ${ec.top_licenses.slice(0, 5).map((l) => `<div class="el-row"><span>${esc(l.license)}</span><strong>${l.share_pct}%（${fmt(l.count)}）</strong></div>`).join('')}
      </div>
      <div class="el-col">
        <h4>高频 README 占位符脏值</h4>
        ${ec.profiles.dirty_placeholder_top10.slice(0, 5).map((p) => `<div class="el-row"><span><code>${esc(p.profile)}</code></span><strong>${p.count} 仓</strong></div>`).join('')}
      </div>
    </div>

    <div class="magazine-cols">
      <div class="mc-col">
        <h4>Profile 分布与 ${ec.profiles.buckets.placeholder_dirty} 处 README 占位符缺陷</h4>
        <p>标准 Profile 以 <code>web</code>（${fmt(ec.profiles.buckets.web)}）、<code>default</code>（${fmt(ec.profiles.buckets.default)}）、<code>desktop</code>（${fmt(ec.profiles.buckets.desktop)}）为主，多 Profile 兼容仓 ${ec.profiles.dual_or_multi_profile_repos} 个；同时检出 <strong>${ec.profiles.buckets.placeholder_dirty} 处</strong>将示例占位符（<code>demo</code> ${ec.profiles.dirty_placeholder_top10[0]?.count || 0} 次、<code>your-profile</code> ${ec.profiles.dirty_placeholder_top10[1]?.count || 0} 次）写入安装命令的工程缺陷。</p>
      </div>
      <div class="mc-col">
        <h4>发现页构建实测高频阻塞项与协议盲区</h4>
        <p>除 <strong>${diagMap.compatibility_version_added || 0} 次</strong>兼容回退外，主要工程故障集中在 <code>unsupported_tarball</code>（${diagMap.unsupported_tarball || 0}）、<code>duplicate_package</code>（${diagMap.duplicate_package || 0}）、<code>private_package</code>（${diagMap.private_package || 0}）、<code>not_dsh_bundle</code>（${diagMap.not_dsh_bundle || 0}）与 <code>invalid_host_range</code>（${diagMap.invalid_host_range || 0}）；另有 ${fmt(noneLic.count)} 仓尚未附带 LICENSE。</p>
      </div>
    </div>

    <div class="baseline-strip sheet-end">
      <h3 class="sub" style="border-bottom-color: rgba(180,83,9,0.22);">5.1 宿主基线版本演进清单（唯一权威口径）</h3>
      <div class="baseline-steps">${baselineStepsHtml}</div>
      <p class="baseline-note">跳过短命中间 rc 且永不纳入下一 minor 的 alpha 版本；未显式声明合法 <code>engines.dsh</code> 区间的插件在宿主跃迁期极易触发静默失效或回退降级。</p>
    </div>
  </section>

  <!-- ================= SHEET 10: CH06 EXCLUDED ECOSYSTEM (ZERO REDUNDANT REPETITION) ================= -->
  <section id="ch6" class="report-sheet">
    <h2 class="ch-title"><span class="ch-idx">06</span><span>被排除的生态：桌面壳浪潮、套娃市场与信噪比治理</span></h2>

    <div class="hero-split">
      <div>
        <p>常规目录报告往往只统计核准清单，忽略了被排除层所携带的结构信号。本仓库实行「榜单排除（<code>leaderboard_exclusions</code>）」与「市场排除（<code>market_exclusions</code>）」双轨解耦机制，既阻断蹭标签与异常星数污染榜单，又完整保留了纯插件之外的第二层产品生态演化证据。</p>
      </div>
      <div class="monument-stat">
        <div class="ms-val">${fmt(h.unique_excluded_or_decoupled_repos)} 仓</div>
        <div class="ms-lbl">三类治理排除与解耦池总规模</div>
        <p class="ms-cap">含独立跨端载体 ${deskShellCnt} 仓、套娃插件市场 ${nestedMktCnt} 仓；全链路编辑精选入围率 0.68%（${h.featured_plugins}/${fmt(h.raw_topic_repos)}）。</p>
      </div>
    </div>

    <figure class="fig">
      <img class="p-h108" src="${chartDataUris.fig13}" alt="图 13：生态治理漏斗与被排除层分流桑基示意图"/>
      <figcaption>图 13：从 GitHub ${fmt(h.raw_topic_repos)} 个原始主题仓到 ${h.featured_plugins} 项编辑精选的治理漏斗及双轨解耦排除池。</figcaption>
    </figure>

    <div class="table-scroll">
      <table class="data">
        <thead><tr><th style="width:26%">排除/解耦子池</th><th class="r" style="width:12%">仓库规模</th><th>主要形态与生态洞察</th></tr></thead>
        <tbody>
          <tr><td><strong>桌面壳 / 独立客户端 / 跨端载体</strong></td><td class="r">${fmt(mExclMap.desktop_shell_client || 0)}</td><td>反映用户对免 Node 环境、独立桌面窗口、企业私有化治理、移动端与 TUI 载体的强烈需求（<code>dsh-Go</code> 8.60 万★、<code>dsh-desktop</code> 3.84 万★、<code>dsh-TUI</code> 9,984★、企业级平台 <code>dsmatrix</code>）。</td></tr>
          <tr><td><strong>套娃市场 / 商店 / 目录</strong></td><td class="r">${fmt(mExclMap.nested_market_store || 0)}</td><td>141 天内涌现逾 500 个分发入口，源于逾 4 万长尾插件的发现检索摩擦与社区策展分发竞争。</td></tr>
          <tr><td><strong>无关蹭标签（硬排除）</strong></td><td class="r">${fmt(hExclMap.unrelated_topic_spam || 0)}</td><td>无实质 DSH 插件能力但附带 <code>dsh-plugin</code> 主题的噪音仓。</td></tr>
          <tr><td><strong>空仓 / 占位 / 测试模板</strong></td><td class="r">${fmt(hExclMap.empty_test_placeholder || 0)}</td><td>无 README 或仅存脚手架默认文件的未完成仓库。</td></tr>
          <tr><td><strong>星数异常 / 既有高星蹭标签</strong></td><td class="r">${fmt(lExclMap.star_anomaly_or_legacy_high_star || 0)}</td><td>仅从 Star 榜隔离以防止榜单失真；其中经核实可用的插件仍保留在市场分发通道中。</td></tr>
        </tbody>
      </table>
    </div>

    <div class="magazine-cols">
      <div class="mc-col">
        <h4>第二生态实证：个人跨端与企业私有化载体</h4>
        <p>在 ${deskShellCnt} 个跨端与桌面壳项目中，移动载体 <code>dsh-Go</code>（8.60 万★）、个人桌面端 <code>dsh-desktop</code>（3.84 万★）、终端形态 <code>dsh-TUI</code>（9,984★）与开源企业级桌面及私有化管理平台 <code>dsmatrix</code>（支持飞书/钉钉/企微/OIDC、模型与 MCP 代理、场景包分发与防篡改审计）共同验证了脱离浏览器的完整入口需求。</p>
      </div>
      <div class="mc-col">
        <h4>四级信噪比漏斗：从 44,397 到 300 项精选</h4>
        <p>全链路依次经过主题硬排过滤（保留 ${fmt(h.verified_catalog_repos)} 核实仓，90.3%）、直装映射与反刷榜清洗（${fmt(h.installable_repos)} 可直装仓，74.5%）、8 宿主基线实测校验（${fmt(h.discovery_index_plugins)} 发现页索引，8.1%）与编辑人工精选（${h.featured_plugins} 项，0.68%）。</p>
      </div>
    </div>

    <div class="note-bar sheet-end">
      <strong>双轨治理口径演进：</strong>将「可安装性」与「榜单公平性」彻底解耦——正规跨生态桥接与双宿主分发插件直接核准放行，高星异常仓仅隔绝 Star 榜以保排名客观，桌面壳与套娃市场同步写入两类排除池以保持插件目录纯净。
    </div>
  </section>

  <!-- ================= SHEET 11: CH07 AWARDS 01/05 (GRAND PODIUM #01 - #03 FULL-WIDTH) ================= -->
  <section id="ch7" class="report-sheet sheet-podium">
    <div class="sheet-running-head">
      <h2 class="srh-title"><span class="ch-idx">07</span><span>2026 DSH 生态年度评选与颁奖大赏</span></h2>
      <span class="gala-folio">奖项 01 / 05</span>
    </div>

    <div class="gala-rubric-open">
      <div><strong>六维 100 分评审模型：</strong>85 分公开脚本复算客观遥测（采用 25 · 共识 20 · 工程 20 · 维护 15 · 文档 5）+ 15 分 68 仓源码/README 实测评审（原创 5 · 架构 5 · 生态影响 5）。</div>
      <div><strong>合规门禁与反作弊：</strong>取消 ${disqualifiedCount} 个疑似刷榜、同步刷量农场及星数异常仓参评资格；主榜 Top 10 执行单一作者上限 2 项规则，确保结果客观可复算。</div>
    </div>

    <figure class="fig">
      <img class="p-h94" src="${chartDataUris.fig14}" alt="图 14：2026 年度最佳插件 Top 10 六维得分全景"/>
    </figure>

    <div class="gala-sub">7.1 主竞赛综合大奖：年度前三甲领奖台（#01 — #03）</div>
    <div class="podium-stack">
      ${top10PodiumHtml}
    </div>
  </section>

  <!-- ================= SHEET 12: CH07 AWARDS 02/05 (#04 - #09 + #10/NOMINEES COMPANION SPLIT) ================= -->
  <section class="report-sheet">
    <div class="sheet-running-head">
      <h3 class="srh-title">7.1 主竞赛综合大奖（#04 — #10）与年度提名</h3>
      <span class="gala-folio">奖项 02 / 05</span>
    </div>

    <div class="gala-grid">
      ${top10MidSixHtml}
      ${top10TenthHtml}
      <aside class="top10-companion">
        <div>
          <div class="gala-sub blue" style="margin-bottom:7px;">主竞赛年度提名（05 项）</div>
          <div class="tc-noms">${top10NomineesHtml}</div>
        </div>
        <div class="tc-metrics">
          <div class="tcm-cell"><div class="k">采用满分 · 25/25</div><div class="v">${esc(top10MaxAdopt.full_name.split('/')[1])}</div><div class="s">净周下载 ${fmt(top10MaxAdopt.weekly_dl)}</div></div>
          <div class="tcm-cell"><div class="k">共识满分 · 20/20</div><div class="v">${esc(top10MaxCons.full_name.split('/')[1])}</div><div class="s">${fmt(top10MaxCons.stars)}★ · 工程满分 ${top10EngFullCount} 款</div></div>
          <div class="tcm-cell"><div class="k">Top 10 群体画像</div><div class="v">均分 ${top10AvgScore} · 跨 ${top10CatCount} 类</div><div class="s">累计 ${fmtWan(top10TotalStars)}★ · ${fmtWan(top10TotalDl)} 周下载</div></div>
          <div class="tcm-cell"><div class="k">长期维护与净值</div><div class="v">平均 ${top10AvgLife} 天</div><div class="s">镜像 ${top10MinMirror}%–${top10MaxMirror}% · 单作者限 2 项</div></div>
        </div>
        <div class="note-bar blue" style="font-size:var(--fs-caption);line-height:var(--lh-compact);">
          <strong>复算与核验说明：</strong>全部 Top 10 与 5 项提名均完成 68 仓源码目录与 CI/测试结构实测，<code>billion-context</code> 按前 3 主版本净下载折算，全部得分脚本公开可复现。
        </div>
      </aside>
    </div>
  </section>

  <!-- ================= SHEET 13: CH07 AWARDS 03/05 (2x2 EDITORIAL GALLERY FOR 4 TECH DISCIPLINES) ================= -->
  <section class="report-sheet sheet-tech">
    <div class="sheet-running-head">
      <h3 class="srh-title">7.2 专业技术单项奖（02 — 05）</h3>
      <span class="gala-folio">奖项 03 / 05</span>
    </div>
    <p class="track-thesis">以 2×2 技术象限呈献架构底座、交互工作台、工作流自动化与多模态连接四条核心工程主线，全部 24 项获奖与提名作品均通过双通道验真与源码评审。</p>

    <div class="tech-quad-grid">
      ${techQuadsHtml}
    </div>
  </section>

  <!-- ================= SHEET 14: CH07 AWARDS 04/05 (5-ROW DISCOVERY OPEN LIST) ================= -->
  <section class="report-sheet sheet-discovery">
    <div class="sheet-running-head">
      <h3 class="srh-title">7.3 特色发现奖（06 — 10）</h3>
      <span class="gala-folio">奖项 04 / 05</span>
    </div>
    <p class="track-thesis">跳出单一 Star 与总下载视角，发掘 Q4 破局黑马、低星高下载幕后底座、跨代常青维护者、社区亚文化创意与中文实装人气作品。</p>

    <div class="ga-stack">
      ${discoveryHtml}
    </div>

    <div class="note-bar blue" style="font-size:var(--fs-caption);line-height:var(--lh-compact);padding:6px 11px;">
      <strong>年末场景新星观察（未满主评周期）：</strong><code>SenmuuuuW/dsh-Grind</code>（DSH 白板导师：圈选提问 + 费曼复述）于 12-25 立项，因未满评选维护周期未计入主奖评分池，但截至 12-31 仅 6 天即获 <strong>812★</strong> 与 <strong>6,319</strong> 周下载（镜像 <strong>32.4%</strong>），标志插件正从“通用效率工具”向“具象教育与交互场景”破圈。
    </div>
  </section>

  <!-- ================= SHEET 15: CH07 AWARDS 05/05 (PARALLEL TRACKS SIDE-BY-SIDE + 3-COL BUILDER GALLERY) ================= -->
  <section class="report-sheet sheet-parallel">
    <div class="sheet-running-head">
      <h3 class="srh-title">7.4 平行赛道特别奖与年度建设者（11 — 13）</h3>
      <span class="gala-folio">奖项 05 / 05</span>
    </div>
    <p class="track-thesis">致敬纯插件之外的跨端独立载体、既有成熟开源项目的跨生态桥接实践，以及全年持续贡献高质量作品的个人开发者与开源组织。</p>

    <div class="parallel-grid">
      ${parallelColsHtml}
    </div>

    <div class="builder-section">
      <div class="builder-head">
        <h4 class="ga-title"><span class="ga-num">13</span>${esc(builderAward.title_zh)}</h4>
        <span class="tq-rule">${esc(builderAward.rule_summary)}</span>
      </div>
      <div class="builder-gallery">
        ${builderPortraitsHtml}
      </div>
      <div class="ga-noms"><span class="ga-nom-label">年度提名：</span>${builderNomsHtml}</div>
    </div>

    <div class="note-bar blue sheet-end">
      <strong>透明审计与公开复现说明：</strong>全部 13 项奖项原始得分、源码评审证据与反作弊淘汰日志均冻结公开于 <code>reports/2026/data/awards-slate.json</code> 与 <code>npm-anti-gaming-audit.json</code>；${disqualifiedCount} 个疑似刷榜、同步刷量账号及星数异常排除仓不具备获奖与提名资格。<br/>
      <strong>一键检索与安装：</strong>在 DSH 左侧「插件」页输入 <code>dsh-market-pro</code> 安装并启用，即可直接检索并一键安装上述全部获奖与提名插件。
    </div>
  </section>

  <!-- ================= SHEET 16: CH08 2027 OUTLOOK, UNIFIED PLAYBOOK BAND & SPLIT CLOSING ================= -->
  <section id="ch8" class="report-sheet sheet-ch8">
    <h2 class="ch-title"><span class="ch-idx">08</span><span>2027 生态趋势研判与分角色行动建议</span></h2>

    <div class="trend-open-grid">
      <div class="to-item"><h4><span class="t-num">01</span>宿主能力收编引发基础补丁洗牌</h4><p><strong>2026 依据：</strong>上下文（${fmt(wCtx.count)}）、多模型路由（${fmt(wRouter.count)}）与用量统计（${fmt(wUsage.count)}）高度拥挤。</p><p><strong>2027 指标：</strong>宿主迈向 <code>0.5–1.0</code> 后，基础补丁新增占比下降，存活项目向深度垂直工作流转型。</p></div>
      <div class="to-item"><h4><span class="t-num">02</span>从数量扩张转入长期维护分化</h4><p><strong>2026 依据：</strong>12 月新建回落（${fmt(decCohort.total)}），而 9 月分群 30 天留存（${sepCohort.gte_30d_pct}%）显著领先 8 月（${augCohort.gte_30d_pct}%）。</p><p><strong>2027 指标：</strong><code>&lt;1h</code> 实验仓占比下滑，持续维护与活跃度向具备 CI 的头部 5% 作者集中。</p></div>
      <div class="to-item"><h4><span class="t-num">03</span>跨端化与企业治理构成第二曲线</h4><p><strong>2026 依据：</strong>${deskShellCnt} 个桌面壳/客户端与 <code>dsh-Go</code>、<code>dsh-desktop</code>，以及开源企业级桌面与私有化管理平台 <code>dsmatrix</code> 验证了独立载体与内网治理需求。</p><p><strong>2027 指标：</strong>企业网关、凭据托管、权限审计与多端协同类项目占比持续抬升。</p></div>
      <div class="to-item"><h4><span class="t-num">04</span>分发规范与安全审查变为硬门槛</h4><p><strong>2026 依据：</strong>${ec.installability.unmapped.pct}% 缺直装映射、${diagMap.unsupported_tarball || 0} 项 tarball 不支持、${diagMap.not_dsh_bundle || 0} 项非合法 bundle。</p><p><strong>2027 指标：</strong>npm 发布率、<code>engines.dsh</code> 声明率与静态安全审计成为主流准入标准。</p></div>
      <div class="to-item"><h4><span class="t-num">05</span>从纯粹工具走向垂直场景与多 Agent 爆发</h4><p><strong>2026 依据：</strong>12 月末白板学习导师 <code>dsh-Grind</code>（6 天 812★ / 32.4% 镜像）与 <code>DS-Bot</code>、<code>dsh-game-studio</code>、<code>dsh-univer-office</code> 共同印证场景化破圈。</p><p><strong>2027 指标：</strong>教育辅导、办公、创作、硬件调试与多智能体协同成为新锐最密集赛道，插件从通用补丁转向具象场景。</p></div>
      <div class="to-item"><h4><span class="t-num">06</span>多源反刷榜成为目录基础设施</h4><p><strong>2026 依据：</strong>原始周下载表含 ${totalRemovedPct}% 噪音与 ${ns.duplicate_hijack_repos_blocked} 例前置依赖误归属。</p><p><strong>2027 指标：</strong>双通道镜像比、60 天曲线形态与 Canonical 归属成为生态榜单标配。</p></div>
    </div>

    <div class="playbook-band">
      <h3 class="sub" style="border-bottom-color: var(--rule);">分角色行动建议</h3>
      <div class="playbook-cols">
        <div class="pb-col"><h4>面向 DSH 宿主团队</h4><p>稳定 <code>engines.dsh</code> 兼容窗口以压降回退税（${diagMap.compatibility_version_added || 0} 次）；为发现页引入分页或增量索引协议（替代整包静态 JSON 拉取）；在脚手架默认生成合规 manifest 与 LICENSE。</p></div>
        <div class="pb-col"><h4>面向插件作者</h4><p>发布 Canonical npm 包并绑定 <code>repository</code> 字段；清除 README 占位符 Profile；对高权限或云端外发功能前置风险提示。</p></div>
        <div class="pb-col"><h4>面向个人与企业用户</h4><p>优先采用 <code>readme-verified</code>、双通道健康下载且跨版本维护的插件；对 0–1★ 新仓与模型代理类扩展先审计权限。</p></div>
      </div>
    </div>

    <div class="pipeline-strip">
      <div class="ps-step"><div class="pk">STAGE 01 · 采集</div><div class="pv">官方宿主遥测</div><div class="pd"><code>fetch-official-dsh.mjs</code></div></div>
      <div class="ps-step"><div class="pk">STAGE 02 · 防刷</div><div class="pv">五层下载审计</div><div class="pd"><code>audit/refine-npm-antigaming.mjs</code></div></div>
      <div class="ps-step"><div class="pk">STAGE 03 · 复算</div><div class="pv">全量指标聚合</div><div class="pd"><code>analyze-ecosystem.mjs</code></div></div>
      <div class="ps-step"><div class="pk">STAGE 04 · 评审</div><div class="pv">评分与源码核验</div><div class="pd"><code>score-awards.mjs</code> · <code>build-awards-slate.mjs</code></div></div>
      <div class="ps-step"><div class="pk">STAGE 05 · 出版</div><div class="pv">图表与双版编译</div><div class="pd"><code>generate-charts.mjs</code> · <code>render-html.mjs</code> · <code>render-pdf.py</code></div></div>
    </div>

    <div id="appendix" class="appendix-full">
      <h3 class="sub">附录：方法论、统计边界与冻结数据包</h3>
      <ol>
        ${m.reproducibility.boundaries.map((b) => `<li>${esc(b)}</li>`).join('')}
        <li>公开平台数据不包含企业内网私有插件、客户端本地卸载率，以及开发者使用 AI 辅助编码的比例。</li>
      </ol>
      <p class="appendix-freeze"><strong>冻结复现包（Commit <code>${headShort}</code> · MIT Open Data）：</strong>全部采集、清洗、指标聚合、评分评审与图表渲染脚本存放于 <code>scripts/annual-report/</code>；冻结基准数据存放于 <code>reports/2026/data/</code>（含 <code>official-dsh-2026.json</code>、<code>npm-anti-gaming-audit.json</code>、<code>annual-metrics-2026.json</code>、<code>awards-slate.json</code> 与 <code>logo-manifest.json</code>），支持全流程独立复算验收。</p>
    </div>
  </section>

  <!-- ================= SHEET 17: DEDICATED FORMAL BACK COVER ================= -->
  <footer class="report-sheet back-cover">
    <div class="bc-top-bar">
      <span>2026 DSH 生态年度报告</span>
      <span>2027-01-01 发布 · 数据截至 2026-12-31</span>
    </div>

    <div class="bc-center">
      <div class="bc-identity">
        <div class="bc-identity-mark">
          <img src="${dshMarketProUri}" alt="DSH Market Pro"/>
          <span>DSH Market Pro</span>
        </div>
        <h2 class="bc-heading">探索完整的 DSH 插件生态</h2>
        <div class="bc-accent-rule" aria-hidden="true"></div>
        <p class="bc-lead">本报告收录的全部 ${fmt(h.verified_catalog_repos)} 个已核实插件仓库、${fmt(h.discovery_index_plugins)} 项官方发现页订阅目录与开源复现数据，均可通过以下入口直接检索、安装与持续追踪。</p>
      </div>

      <div class="bc-access-ledger">
        <div class="bc-access-row">
          <div class="bc-ar-label">DSH 内置插件市场</div>
          <div class="bc-ar-body">
            <p class="bc-ar-desc">在 DSH 左侧「插件」页输入 <strong>dsh-market-pro</strong> 安装并启用，即可一站完成全量插件检索、一键安装、批量更新与只读安全检查。</p>
            <div><a class="action-link" href="https://www.npmjs.com/package/dsh-market-pro">npmjs.com/package/dsh-market-pro</a></div>
          </div>
        </div>
        <div class="bc-access-row">
          <div class="bc-ar-label">官方「发现」页订阅源</div>
          <div class="bc-ar-body">
            <p class="bc-ar-desc">无需安装插件，在 DSH 发现页添加自定义订阅源，直连精选插件。</p>
            <div><a class="action-link" href="https://dsh-market-pro.com/index.json">https://dsh-market-pro.com/index.json</a></div>
          </div>
        </div>
        <div class="bc-access-row">
          <div class="bc-ar-label">在线目录与历期报告</div>
          <div class="bc-ar-body">
            <p class="bc-ar-desc">在线浏览全部分类插件、npm 与国内镜像下载趋势，以及历期生态月报与年报。</p>
            <div><a class="action-link" href="https://dsh-market-pro.com/">https://dsh-market-pro.com/</a></div>
          </div>
        </div>
        <div class="bc-access-row">
          <div class="bc-ar-label">开源数据与复现代码</div>
          <div class="bc-ar-body">
            <p class="bc-ar-desc">获取每日收录快照、异常下载排查日志、年度评选脚本及本报告完整生成代码（MIT 开源）。</p>
            <div><a class="action-link" href="https://github.com/bruc3van/awesome-dsh-plugin-pro">github.com/bruc3van/awesome-dsh-plugin-pro</a></div>
          </div>
        </div>
      </div>

      <div class="bc-follow-row">
        <span class="bc-follow-text">关注作者，获取后续 DSH 生态月报、年度榜单与开源项目更新</span>
        <a class="action-link x-link bc-follow-handle" href="https://x.com/bruc3van">${xLogoSvg}@bruc3van</a>
      </div>
    </div>

    <div class="bc-lower-anchor">
      <div class="bc-meta-grid">
        <div class="bc-meta-cell">
          <div class="bc-meta-k">出品方</div>
          <div class="bc-meta-v">DSH Market Pro</div>
          <div class="bc-meta-s">dsh-market-pro.com</div>
        </div>
        <div class="bc-meta-cell">
          <div class="bc-meta-k">作者与排版</div>
          <div class="bc-meta-v">@bruc3van</div>
          <div class="bc-meta-s">x.com/bruc3van</div>
        </div>
        <div class="bc-meta-cell">
          <div class="bc-meta-k">统计周期</div>
          <div class="bc-meta-v">2026.06 — 12</div>
          <div class="bc-meta-s">数据快照 ${headShort}</div>
        </div>
        <div class="bc-meta-cell">
          <div class="bc-meta-k">发布与许可</div>
          <div class="bc-meta-v">2027-01-01</div>
          <div class="bc-meta-s">聚合数据 MIT 开源</div>
        </div>
      </div>

      <div class="bc-colophon">
        <p class="bc-legal-block"><strong>研究声明与数据来源：</strong>本报告由社区研究与插件市场项目 DSH Market Pro（官网 dsh-market-pro.com · DSH 插件 dsh-market-pro）独立出品。分析基于 awesome-dsh-plugin-pro 持续维护的每日收录与审核记录，结合 deepseek-ai/deepseek-harness 官方仓库、GitHub、npm 与 npmmirror 公开数据整理统计。</p>
        <p class="bc-legal-block"><strong>版权与授权声明：</strong>© 2026–2027 <a class="action-link x-link" href="https://x.com/bruc3van">${xLogoSvg}@bruc3van</a> · DSH Market Pro. 版权所有。报告正文、图表与版式欢迎署名转载与引用（请注明出处：DSH Market Pro / dsh-market-pro.com），未经许可不得用于商业转售或去署名再分发；底层聚合数据与复现脚本遵循 MIT 协议开放。</p>
      </div>
    </div>
  </footer>
</main>
</body>
</html>
`
}
