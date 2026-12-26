/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'Kuber Sethi',
  author: 'Kuber Sethi',
  headerTitle: 'Kuber Sethi',
  description: 'Software Engineer in New York City. Writing, projects, and notes.',
  language: 'en-us',
  theme: 'light', // Default to warm Morning Newsprint paper; users can switch to Evening Edition
  siteUrl: 'https://kubersethi.com',
  siteRepo: 'https://github.com/KuberSethi/kubersethi.github.io',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/kub.jpg`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/kub.jpg`,
  email: '',
  github: 'https://github.com/KuberSethi',
  facebook: 'https://www.facebook.com/kuber.sethi',
  linkedin: 'https://www.linkedin.com/in/kubersethi',
  instagram: 'https://www.instagram.com/kuber_sethi/?hl=en',
  locale: 'en-US',
  stickyNav: false,
  analytics: {},
  newsletter: {
    provider: '',
  },
  comments: undefined,
  search: {
    provider: 'kbar',
    kbarConfig: {
      searchDocumentsPath: `${process.env.BASE_PATH || ''}/search.json`,
    },
  },
}

module.exports = siteMetadata
