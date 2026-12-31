/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'Indo Yoon — Systems, Rust & AI Engineering',
  author: 'Indo Yoon',
  headerTitle: 'Indo Yoon',
  description:
    'First-hand engineering essays and open-source systems by Indo Yoon — Software Engineer at SAP Labs Korea, author of Beginning Axum (Apress), and creator of LogXide, Ferryx, and OpenPeach.',
  language: 'en',
  theme: 'light', // light mineral-paper + obsidian specimen default; user toggle switches to dark
  siteUrl: 'https://devbull.xyz',
  siteRepo: 'https://github.com/Indosaram/devbull.xyz',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/logo.png`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/twitter-card.png`,
  email: 'freedomzero91@gmail.com',
  github: 'https://github.com/Indosaram',
  linkedin: 'https://www.linkedin.com/in/indo-yoon-20638a117/',
  locale: 'en-US',
  stickyNav: false,
  analytics: {
    googleAnalytics: {
      googleAnalyticsId: 'G-T58S285F5Y',
    },
  },
  newsletter: {
    provider: '',
  },
  comments: {
    provider: 'giscus',
    giscusConfig: {
      repo: 'Indosaram/devbull.xyz',
      repositoryId: 'R_kgDOOAt7-A',
      category: 'Announcements',
      categoryId: 'DIC_kwDOOAt7-M4CnaOT',
      mapping: 'pathname',
      reactions: '1',
      metadata: '0',
      theme: 'preferred_color_scheme',
      darkTheme: 'transparent_dark',
      themeURL: '',
      lang: 'en',
    },
  },
  search: {
    provider: 'kbar',
    kbarConfig: {
      searchDocumentsPath: 'search.json',
    },
  },
}

module.exports = siteMetadata
