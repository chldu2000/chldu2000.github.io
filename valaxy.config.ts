import type { ThemeConfig } from 'valaxy-theme-mei'
import { addonTwikoo } from 'valaxy-addon-twikoo'
import { defineValaxyConfig } from 'valaxy'

/**
 * User Config
 */
export default defineValaxyConfig<ThemeConfig>({
  // site config see site.config.ts

  theme: 'mei',

  themeConfig: {
    field: {
      matter: { link: '/projects' },
      energy: { link: '/about' },
      information: { link: '/posts' },
    },

    posts: {
      excerpt: 'reveal',
      landauer: true,
      links: [{ text: '友链', link: '/links' }],
    },

    footer: {
      since: 2020,
      beian: {
        enable: false,
        icp: '',
      },
    },
  },

  addons: [
    addonTwikoo({
      envId: 'https://twikoo.afool.top/',
    }),
  ],
})
