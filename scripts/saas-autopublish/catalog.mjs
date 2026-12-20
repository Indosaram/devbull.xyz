/**
 * Global Recurring SaaS Affiliate Catalog (PartnerStack & Impact)
 * Replicates vpn-mall.com's auto-SEO engine structure for devbull.xyz B2B SaaS verticals.
 */

export const FTC_EN_DISCLOSURE =
  'Disclosure: Some links in this article are affiliate links. If you sign up through them, I may earn a recurring commission at no extra cost to you.'

export const FTC_KO_DISCLOSURE =
  '안내: 이 글에는 제휴 링크가 포함되어 있으며, 링크를 통해 가입·구독 시 일정액의 수수료를 제공받을 수 있습니다.'

export const SAAS_CATALOG = [
  {
    slug: 'elevenlabs',
    name: 'ElevenLabs',
    network: 'PartnerStack',
    category: 'AI Voice & Audio',
    commissionSummary: '22% recurring (12 months)',
    baseUrl: 'https://try.elevenlabs.io/',
    envParamKey: 'PARTNERSTACK_ELEVENLABS_REF',
    defaultRef: 'devbull_ps',
    pricingTier: 'Free / Starter $5/mo / Creator $22/mo',
    bestFor: 'Multilingual voiceovers, dubbing, and API-driven TTS pipelines',
  },
  {
    slug: 'murf-ai',
    name: 'Murf AI',
    network: 'PartnerStack',
    category: 'AI Voiceover Studio',
    commissionSummary: '20% recurring (24 months)',
    baseUrl: 'https://get.murf.ai/',
    envParamKey: 'PARTNERSTACK_MURF_REF',
    defaultRef: 'devbull_ps',
    pricingTier: 'Creator $19/mo / Business $66/mo',
    bestFor: 'Product demos, training decks, and team voiceover collaboration',
  },
  {
    slug: 'gamma',
    name: 'Gamma',
    network: 'PartnerStack',
    category: 'AI Presentations & Docs',
    commissionSummary: '30% recurring (12 months)',
    baseUrl: 'https://gamma.app/',
    envParamKey: 'PARTNERSTACK_GAMMA_REF',
    defaultRef: 'devbull_ps',
    pricingTier: 'Free / Plus $8/mo / Pro $15/mo',
    bestFor: 'Fast investor decks, technical one-pagers, and client proposals',
  },
  {
    slug: 'browse-ai',
    name: 'Browse AI',
    network: 'PartnerStack',
    category: 'No-Code Web Scraping & Monitoring',
    commissionSummary: '20% lifetime recurring',
    baseUrl: 'https://www.browse.ai/',
    envParamKey: 'PARTNERSTACK_BROWSEAI_REF',
    defaultRef: 'devbull_ps',
    pricingTier: 'Starter $19/mo / Professional $99/mo',
    bestFor: 'Competitor price monitoring and scheduled structured extraction',
  },
  {
    slug: 'semrush',
    name: 'Semrush',
    network: 'Impact',
    category: 'SEO & Content Intelligence',
    commissionSummary: '$200 per new subscription + $10 trial',
    baseUrl: 'https://www.semrush.com/',
    envParamKey: 'IMPACT_SEMRUSH_REF',
    defaultRef: 'devbull_imp',
    pricingTier: 'Pro $139.95/mo / Guru $249.95/mo',
    bestFor: 'Keyword gap analysis, technical site audits, and SERP tracking',
  },
  {
    slug: 'hubspot',
    name: 'HubSpot',
    network: 'Impact',
    category: 'CRM & Marketing Automation',
    commissionSummary: '30% recurring (12 months)',
    baseUrl: 'https://www.hubspot.com/',
    envParamKey: 'IMPACT_HUBSPOT_REF',
    defaultRef: 'devbull_imp',
    pricingTier: 'Free CRM / Starter $15/seat/mo',
    bestFor: 'Inbound lead capture, email sequences, and startup CRM pipelines',
  },
  {
    slug: 'invideo',
    name: 'InVideo AI',
    network: 'Impact',
    category: 'AI Video Production',
    commissionSummary: '25%-50% commission on plans',
    baseUrl: 'https://invideo.io/',
    envParamKey: 'IMPACT_INVIDEO_REF',
    defaultRef: 'devbull_imp',
    pricingTier: 'Plus $20/mo / Max $48/mo',
    bestFor: 'Script-to-video faceless YouTube and short-form marketing clips',
  },
]

export function findSaasProgram(slug) {
  const key = String(slug || '')
    .trim()
    .toLowerCase()
  return SAAS_CATALOG.find((item) => item.slug === key) || null
}

export function buildAffiliateUrl(program, env = process.env, campaign = 'devbull_saas_seo') {
  const url = new URL(program.baseUrl)
  if (url.protocol !== 'https:') {
    throw new Error(`Affiliate base URL must be HTTPS: ${program.baseUrl}`)
  }
  const ref = (env[program.envParamKey] || program.defaultRef || '').trim()
  if (ref) {
    url.searchParams.set('via', ref)
  }
  url.searchParams.set('utm_source', 'devbull')
  url.searchParams.set('utm_medium', 'affiliate')
  url.searchParams.set('utm_campaign', campaign)
  return url.toString()
}
