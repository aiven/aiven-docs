import {themes as prismThemes} from 'prism-react-renderer';
import type {Config, PluginConfig} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeLlmsMarkers from './src/plugins/rehype-llms-markers';

const currentMonth = new Date().getMonth();
const isJune = currentMonth === 5;

const baseUrl = process.env.BASEURL || '/docs/';
const llmsTxtUrl = `${baseUrl.replace(/\/$/, '')}/llms.txt`;

const posthogPlugin: PluginConfig = process.env.POSTHOG_PUBLIC_KEY
  ? [
      'posthog-docusaurus',
      {
        apiKey: process.env.POSTHOG_PUBLIC_KEY,
        appUrl: 'https://eu.i.posthog.com',
        autocapture: false,
        capture_pageview: false,
        capture_pageleave: false,
        capture_heatmaps: false,
        disable_session_recording: true,
        opt_out_capturing_by_default: true,
        opt_out_persistence_by_default: true,
      },
    ]
  : null;

const config: Config = {
  // Testing faster build
  future: {
    v4: {
      removeLegacyPostBuildHeadAttribute: true,
    },
    faster: true,
  },
  title: 'Aiven docs',
  tagline: 'Your AI-ready Open Source Data Platform',
  favicon: 'images/favicon.ico',
  url: 'https://aiven.io/',
  baseUrl,
  organizationName: 'Aiven',
  projectName: 'docs',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  trailingSlash: false,
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'zd-site-verification',
        content: '1tsz6w2s2we597lbplg9ou',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: `${baseUrl}fonts/Inter/InterVariable.woff2`,
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'style',
      attributes: {
        type: 'text/css',
        rel: 'stylesheet',
      },
      innerHTML: `
        @font-face {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 100 900;
          font-display: swap;
          src: url(${baseUrl}fonts/Inter/InterVariable.woff2) format('woff2');
        }
      `,
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'alternate',
        type: 'text/plain',
        href: llmsTxtUrl,
      },
    },
  ],
  themes: ['@docusaurus/theme-mermaid'],
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: process.env.ROUTEBASEPATH || '/',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/aiven/aiven-docs/blob/main',
          showLastUpdateAuthor: false,
          showLastUpdateTime: true,
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        theme: {
          customCss: [
            './src/css/colors.css',
            './src/css/navbar.css',
            './src/css/admonitions.css',
            './src/css/custom.css',
          ],
        },
        sitemap: {
          ignorePatterns: [`${baseUrl}search`],
        },
      } satisfies Preset.Options,
    ],
  ],
  stylesheets: [
    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.13.24/dist/katex.min.css',
      type: 'text/css',
      integrity:
        'sha384-odtC+0UGzzFL/6PNoE8rX/SPcQDXBJ+uRepguP4QkPCm2LBxH3FA3y+fKSiJ+AmM',
      crossorigin: 'anonymous',
    },
  ],
  scripts: [
    {
      src: 'https://analytics.ahrefs.com/analytics.js',
      'data-key': 'aKHyPgCOLHo1m4IX2uzglw',
      async: true,
    },
    {src: '/docs/page_scripts/snowplow.js', defer: true},
    {
      src: 'https://cdn.cookielaw.org/scripttemplates/otSDKStub.js',
      'data-document-language': 'true',
      type: 'text/javascript',
      'data-domain-script': '0623fbc6-a463-4822-a7a4-fdb5afcc3afb',
    },
    {src: '/docs/page_scripts/onetrust.js', defer: true},
    {
      src: 'https://widget.kapa.ai/kapa-widget.bundle.js',
      async: true,
      'data-website-id': '97dbdbe6-f293-4969-9d76-2204feaf543b', // this is not a secret
      'data-project-name': 'Aiven Kapa AI',
      'data-webmcp-enabled': 'true',
      'data-user-analytics-cookie-enabled': 'false',
      'data-project-color': '#5FFA74',
      'data-project-logo': 'https://aiven.io/docs/images/crabby_RGB_blk.svg',
      'data-modal-title': 'Ask Aiven docs AI',
      'data-customization-id': '295c311c-4c9d-45c4-80fc-5488997c790a',
      'data-modal-image-width': '38px',
      'data-button-hide': 'true',
      'data-mcp-enabled': 'true',
      'data-mcp-server-url': 'https://mcp.aiven.live/mcp',
      'data-modal-header-bg-color': '#F3FDF5',
      'data-modal-header-border-bottom': '1px solid #D8DBE3',
      'data-font-family': 'Inter',
      'data-modal-disclaimer-font-size': '12px',
      'data-modal-disclaimer-text-color': '#454C60',
      'data-modal-disclaimer-bg-color': 'transparent',

      // Clear button
      'data-thread-clear-button-height': '2.25rem',
      'data-thread-clear-button-padding-x': '1rem',
      'data-thread-clear-button-padding-y': '0',
      'data-thread-clear-button-font-size': '0.875rem',
      'data-thread-clear-button-border-radius': '0.375rem',
      'data-thread-clear-button-bg-color': '#ECFDF0',
      'data-thread-clear-button-hover-bg-color': '#DFF8E4',
      'data-thread-clear-button-text-color': '#05080F',
      'data-thread-clear-button-icon-size': '1rem',

      // Copy button
      'data-answer-copy-button-height': '2.25rem',
      'data-answer-copy-button-padding-x': '1rem',
      'data-answer-copy-button-padding-y': '0',
      'data-answer-copy-button-font-size': '0.875rem',
      'data-answer-copy-button-border-radius': '0.375rem',
      'data-answer-copy-button-bg-color': '#ECFDF0',
      'data-answer-copy-button-hover-bg-color': '#DFF8E4',
      'data-answer-copy-button-text-color': '#05080F',
      'data-answer-copy-button-icon-size': '1rem',

      // Feedback buttons
      'data-answer-feedback-info-text':
        'You can also provide comments after selecting a rating.',

      // Example questions and disclaimer
      'data-modal-example-questions-title': 'Example questions:',
      'data-modal-example-questions':
        'How do I set up billing for a project in my organization?, How do I migrate data to Aiven for PostgreSQL?, I want to use Terraform to create a Kafka service.',
      'data-example-question-button-hover-bg-color': '#ECFDF0',
      'data-modal-ask-ai-input-placeholder': 'Ask any question about Aiven',
      'data-modal-disclaimer':
        "This AI chatbot generates answers based only on Aiven's documentation, changelog, and some webpages. The responses may contain errors.\n\n" +
        'For best results, include information like which tool you are using (Console, API, CLI, Terraform), the service type, and other details.\n\n' +
        "**Don't include personal or sensitive information in your questions.** For more information, review Aiven's [website terms of use](https://aiven.io/website-terms) and kapa.ai's [privacy policy](https://www.kapa.ai/content/privacy-policy).",
    },
    {src: '/docs/page_scripts/kapa-ai-trigger.js'},
  ],
  plugins: [
    './src/plugins/svg-fix/index.ts',
    [
      './src/plugins/published-url/index.ts',
      {publishedBaseUrl: 'https://aiven.io/docs'},
    ],
    'docusaurus-plugin-image-zoom',
    posthogPlugin,
    [
      '@signalwire/docusaurus-plugin-llms-txt',
      {
        siteTitle: 'Aiven docs',
        siteDescription:
          'Official technical documentation for Aiven, the AI-ready Open Source Data Platform. Guides cover conceptual and procedural information on managed data services, Runtime applications, Managed Agents, AI gateway, and more.',
        depth: 3,
        content: {
          enableLlmsFullTxt: true,
          excludeRoutes: ['**/search', '**/search.md'],
          relativePaths: false,
          beforeDefaultRehypePlugins: [rehypeLlmsMarkers],
        },
      },
    ],
  ],
  themeConfig: {
    image: 'images/site-preview.png',
    navbar: {
      title: 'aiven',
      logo: {
        alt: 'Aiven docs',
        src: isJune
          ? 'images/rainbowcrab.svg'
          : 'images/aiven_logo_RGB_blk.svg',
        srcDark: isJune
          ? 'images/rainbowcrab.svg'
          : 'images/aiven_logo_RGB_wht.svg',
      },
      items: [
        {
          type: 'docSidebar',
          position: 'left',
          label: 'Get started',
          sidebarId: 'getstarted',
        },
        {
          type: 'docSidebar',
          position: 'left',
          label: 'Products',
          sidebarId: 'products',
        },
        {
          type: 'docSidebar',
          position: 'left',
          label: 'Admin',
          sidebarId: 'admin',
        },
        {
          type: 'docSidebar',
          position: 'left',
          label: 'Dev tools',
          sidebarId: 'devtools',
        },
        {
          type: 'docSidebar',
          position: 'left',
          label: 'AI tools',
          sidebarId: 'aitools',
        },
        {
          label: 'Aiven Console',
          position: 'right',
          href: 'https://console.aiven.io/login',
        },
        {
          type: 'search',
          position: 'right',
        },
        {
          type: 'custom-kapaAIButton',
          position: 'right',
        },
      ],
    },
    docs: {
      sidebar: {
        autoCollapseCategories: true,
      },
    },
    algolia: {
      appId: 'TVLG5RQH07',
      apiKey: '1beac99b8c1f460aca8bfa515a6dda6f',
      indexName: 'aiven',
      contextualSearch: true,
      searchPagePath: 'search',
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Company',
          items: [
            {
              label: 'About',
              href: 'https://aiven.io/about',
            },
            {
              label: 'Contact us',
              href: 'https://aiven.io/contact',
            },
            {
              label: 'Careers',
              href: 'https://aiven.io/careers',
            },
            {
              label: 'Blog',
              href: 'https://aiven.io/blog',
            },
            {
              label: 'Events calendar',
              href: 'https://aiven.io/events',
            },
            {
              label: 'Newsletter',
              href: 'https://aiven.io/newsletter',
            },
          ],
        },
        {
          title: 'Product',
          items: [
            {
              label: 'Schedule a demo',
              href: 'https://aiven.io/book-demo',
            },
            {
              label: 'Pricing',
              href: 'https://aiven.io/pricing',
            },
            {
              label: 'Support tiers',
              href: 'https://aiven.io/support-services',
            },
            {
              label: 'Product updates',
              href: 'https://aiven.io/changelog',
            },
            {
              label: 'Status',
              href: 'https://status.aiven.io',
            },
          ],
        },
        {
          title: 'Legal',
          items: [
            {
              label: 'Terms',
              href: 'https://aiven.io/terms',
            },
            {
              label: 'SLA',
              href: 'https://aiven.io/sla',
            },
            {
              label: 'Privacy policy',
              href: 'https://aiven.io/privacy',
            },
            {
              label: 'Security',
              href: 'https://aiven.io/security-compliance',
            },
            {
              html: '<button type="button" class="optanon-toggle-display footer__link-item" aria-label="Click here to change cookie settings" style="background:none;border:0;padding:0;color:inherit;font:inherit;cursor:pointer;text-align:left;">Cookie settings</button>',
            },
          ],
        },
      ],
      copyright: `Copyright © Aiven 2016-${new Date().getFullYear()}. Apache, Apache Kafka, Kafka, Apache Flink, and Flink, are either registered trademarks or trademarks of the Apache Software Foundation in the United States and/or other countries. ClickHouse is a registered trademark of ClickHouse, Inc. OpenSearch, PostgreSQL, MySQL, Grafana, Valkey, Thanos, Terraform, and Kubernetes are trademarks and property of their respective owners. All product and service names used in this website are for identification purposes only and do not imply endorsement.`,
    },
    prism: {
      theme: prismThemes.nightOwl,
      darkTheme: prismThemes.dracula,
      defaultLanguage: 'bash',
      additionalLanguages: ['bash', 'diff', 'hcl', 'json', 'php'],
    },
    mermaid: {
      options: {
        // Mermaid's own default. Lower values make larger diagrams fail to
        // render with "Maximum text size in diagram exceeded".
        maxTextSize: 50000,
      },
    },
    markdown: {
      format: 'mdx',
      mermaid: true,
      mdx1Compat: {
        comments: false,
        admonitions: false,
        headingIds: false,
      },
    },
    zoom: {
      selector: '.markdown > img, .markdown img.zoomable',
      background: {
        light: 'rgb(255, 255, 255)',
        dark: 'rgb(5, 8, 15)',
      },
      config: {
        // options you can specify via https://github.com/francoischalifour/medium-zoom#usage
      },
    },
  } satisfies Preset.ThemeConfig,
  clientModules: [
    require.resolve('./static/page_scripts/tracking.ts'),
    require.resolve('./static/page_scripts/highlightAskKapa.ts'),
  ],
};

export default config;
