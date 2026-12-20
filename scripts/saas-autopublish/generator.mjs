import {
  buildAffiliateUrl,
  findSaasProgram,
  FTC_EN_DISCLOSURE,
  FTC_KO_DISCLOSURE,
  SAAS_CATALOG,
} from './catalog.mjs'

/**
 * Generates a Contentlayer-compatible MDX draft for a recurring SaaS program,
 * enforcing upfront FTC disclosure and verified tracking links.
 */
export function generateSaasReviewMdx({
  slug,
  lang = 'en',
  date = new Date().toISOString().slice(0, 10),
  draft = true,
  env = process.env,
}) {
  const program = findSaasProgram(slug)
  if (!program) {
    throw new Error(`Unknown SaaS program slug: ${slug}`)
  }

  const trackingUrl = buildAffiliateUrl(program, env)
  const isKo = lang === 'ko'
  const disclosure = isKo ? FTC_KO_DISCLOSURE : FTC_EN_DISCLOSURE
  const title = isKo
    ? `${program.name} 요금제·실사용 리뷰 및 대안 비교 (${date.slice(0, 4)})`
    : `${program.name} Pricing, Workflow Review & Alternatives (${date.slice(0, 4)})`
  const summary = isKo
    ? `${program.name}(${program.category})의 핵심 기능, 요금제, 자동화 워크플로우 적합성을 비교 정리합니다.`
    : `Hands-on breakdown of ${program.name} (${program.category}): pricing tiers, automation fit, and alternatives.`

  const peers = SAAS_CATALOG.filter((p) => p.slug !== program.slug).slice(0, 2)
  const comparisonRows = [program, ...peers]
    .map(
      (p) =>
        `| ${p.name} | ${p.category} | ${p.pricingTier} | ${p.bestFor} |`
    )
    .join('\n')

  const body = isKo
    ? `> ${disclosure}

## 한눈에 보기

- **카테고리**: ${program.category}
- **요금 구간**: ${program.pricingTier}
- **추천 대상**: ${program.bestFor}
- **공식 체험 링크**: [${program.name} 시작하기](${trackingUrl})

## 주요 대안 비교

| 서비스 | 카테고리 | 요금제 | 추천 용도 |
| --- | --- | --- | --- |
${comparisonRows}

## 도입 전 체크리스트

1. 무료 플랜 또는 체험 구간에서 실제 팀 워크플로우(API 한도·출력 품질)를 먼저 검증합니다.
2. 월간 결제 vs 연간 결제 할인율을 비교해 고정비 누수를 막습니다.
3. 기존 자동화 스택(Webhook, Zapier/Make, CLI)과의 연동 비용을 확인합니다.
`
    : `> ${disclosure}

## Executive Summary

- **Category**: ${program.category}
- **Pricing**: ${program.pricingTier}
- **Best For**: ${program.bestFor}
- **Official Trial**: [Try ${program.name}](${trackingUrl})

## Quick Comparison

| Tool | Category | Pricing | Best For |
| --- | --- | --- | --- |
${comparisonRows}

## Evaluation Checklist

1. Validate API quotas, export formats, and latency on the free/starter tier before upgrading.
2. Compare annual vs. monthly billing against actual seat utilization.
3. Verify webhook or REST API integration overhead with your existing automation stack.
`

  const mdx = `---
title: "${title.replace(/"/g, '\\"')}"
date: '${date}'
lastmod: '${date}'
lang: '${lang}'
tags: ['saas', '${program.slug}', 'automation']
draft: ${draft ? 'true' : 'false'}
summary: "${summary.replace(/"/g, '\\"')}"
---

${body}`

  if (!mdx.includes(disclosure)) {
    throw new Error('Compliance error: disclosure missing from generated MDX')
  }

  return {
    filename: `saas-${program.slug}-${lang}.mdx`,
    slug: `saas-${program.slug}-${lang}`,
    program,
    trackingUrl,
    mdx,
  }
}

/**
 * Mirrors vpn-mall.com's growth-tasks.js: selects page-2 / low-CTR GSC URLs
 * (impressions >= minImpressions, CTR < maxCtr, position 5..25) for title/intro rewrites.
 */
export function planGrowthRewrites(
  gscRows,
  { minImpressions = 100, maxCtr = 0.03, minPosition = 5, maxPosition = 25, limit = 3 } = {}
) {
  return [...gscRows]
    .filter(
      (r) =>
        Number(r.impressions) >= minImpressions &&
        Number(r.ctr) < maxCtr &&
        Number(r.position) >= minPosition &&
        Number(r.position) <= maxPosition
    )
    .sort((a, b) => Number(b.impressions) - Number(a.impressions))
    .slice(0, limit)
    .map((r) => ({
      url: r.url,
      impressions: Number(r.impressions),
      ctr: Number(r.ctr),
      position: Number(r.position),
      action: 'rewrite_title_and_intro_cta',
    }))
}
