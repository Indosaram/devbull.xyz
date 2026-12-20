#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { generateSaasReviewMdx, planGrowthRewrites } from './generator.mjs'

const args = process.argv.slice(2)
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag)
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback
}

const slug = getArg('--slug', 'elevenlabs')
const lang = getArg('--lang', 'en')
const outDir = getArg('--out', '')
const dryRun = args.includes('--dry-run')

const generated = generateSaasReviewMdx({ slug, lang, draft: true })

let writtenPath = null
if (outDir && !dryRun) {
  fs.mkdirSync(outDir, { recursive: true })
  writtenPath = path.join(outDir, generated.filename)
  fs.writeFileSync(writtenPath, generated.mdx, 'utf8')
}

const sampleRewritePlan = planGrowthRewrites([
  {
    url: 'https://devbull.xyz/blog/axum-rust-framework',
    impressions: 420,
    ctr: 0.012,
    position: 11.4,
  },
  {
    url: 'https://devbull.xyz/blog/saas-elevenlabs-en',
    impressions: 260,
    ctr: 0.019,
    position: 8.2,
  },
  { url: 'https://devbull.xyz/blog/already-high-ctr', impressions: 500, ctr: 0.09, position: 2.1 },
])

console.log(
  JSON.stringify(
    {
      ok: true,
      dryRun,
      filename: generated.filename,
      network: generated.program.network,
      commissionSummary: generated.program.commissionSummary,
      trackingUrl: generated.trackingUrl,
      writtenPath,
      mdxBytes: Buffer.byteLength(generated.mdx, 'utf8'),
      sampleGrowthRewrites: sampleRewritePlan,
    },
    null,
    2
  )
)
