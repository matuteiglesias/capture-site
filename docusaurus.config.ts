import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Speech Capture Framework',
  tagline: 'A compact framework for turning live human cognition into usable artifacts.',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://YOUR_DOMAIN_HERE',
  baseUrl: '/',

  organizationName: 'matuteiglesias',
  projectName: 'capture-site',

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/matuteiglesias/capture-site/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Speech Capture Framework',
      logo: {
        alt: 'Speech Capture Framework Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          to: '/',
          label: 'Home',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          href: 'https://github.com/matuteiglesias/capture-site',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {label: 'Overview', to: '/docs/overview'},
            {label: 'Core Principles', to: '/docs/core-principles'},
            {label: 'Capture Modes', to: '/docs/capture-modes'},
            {label: 'Quick Routing', to: '/docs/quick-routing'},
            {label: 'Templates', to: '/docs/templates'},
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/matuteiglesias/capture-site',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Matias Iglesias.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
