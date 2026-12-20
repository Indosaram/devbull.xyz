import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  buildAffiliateUrl,
  findSaasProgram,
  FTC_EN_DISCLOSURE,
  FTC_KO_DISCLOSURE,
  SAAS_CATALOG,
} from './catalog.mjs'
import { generateSaasReviewMdx, planGrowthRewrites } from './generator.mjs'

test('catalog covers PartnerStack and Impact recurring SaaS programs with HTTPS URLs', () => {
  const networks = new Set(SAAS_CATALOG.map((p) => p.network))
  assert.ok(networks.has('PartnerStack'))
  assert.ok(networks.has('Impact'))
  for (const p of SAAS_CATALOG) {
    const url = buildAffiliateUrl(p, { [p.envParamKey]: 'custom_ref_123' })
    assert.ok(url.startsWith('https://'))
    assert.ok(url.includes('via=custom_ref_123'))
    assert.ok(url.includes('utm_source=devbull'))
  }
})

test('generateSaasReviewMdx produces valid Contentlayer frontmatter and upfront FTC disclosure', () => {
  const en = generateSaasReviewMdx({ slug: 'elevenlabs', lang: 'en', date: '2026-12-20' })
  assert.equal(en.filename, 'saas-elevenlabs-en.mdx')
  assert.ok(en.mdx.includes("lang: 'en'"))
  assert.ok(en.mdx.includes('draft: true'))
  assert.ok(en.mdx.includes(FTC_EN_DISCLOSURE))
  assert.ok(en.mdx.includes(en.trackingUrl))

  const ko = generateSaasReviewMdx({ slug: 'semrush', lang: 'ko', date: '2026-12-20' })
  assert.equal(ko.filename, 'saas-semrush-ko.mdx')
  assert.ok(ko.mdx.includes("lang: 'ko'"))
  assert.ok(ko.mdx.includes(FTC_KO_DISCLOSURE))
  assert.equal(findSaasProgram('nonexistent'), null)
})

test('planGrowthRewrites selects high-impression low-CTR page-2 targets in descending order', () => {
  const plan = planGrowthRewrites([
    { url: '/low-imp', impressions: 20, ctr: 0.01, position: 10 },
    { url: '/high-ctr', impressions: 800, ctr: 0.08, position: 6 },
    { url: '/target-b', impressions: 210, ctr: 0.015, position: 14 },
    { url: '/target-a', impressions: 650, ctr: 0.011, position: 9 },
  ])
  assert.equal(plan.length, 2)
  assert.equal(plan[0].url, '/target-a')
  assert.equal(plan[1].url, '/target-b')
})
