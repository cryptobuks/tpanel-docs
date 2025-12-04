// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const themes = require('prism-react-renderer').themes;
const lightCodeTheme = themes.github;
const darkCodeTheme = themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: '宝塔面板文档',
  tagline: '安全高效的服务器运维面板',
  url: 'https://docs.bt.cn',
  baseUrl: '/',
  onBrokenLinks: 'warn',
  favicon: 'img/favicon.ico',
  
  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'KincaidYang', // Usually your GitHub org/user name.
  projectName: 'bt-docs', // Usually your repo name.

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
    localeConfigs: {
      'zh-Hans': {
        htmlLang: 'zh-Hans',
      },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://cnb.cool/btpanel/docs/-/tree/main/',
          // 版本化配置
          lastVersion: 'current',
          versions: {
            current: {
              label: 'latest',
              path: '/',
            },
            '10.0': {
              label: '10.0.0 LTS',
              path: '/10.0/',
              banner: 'none',
            },
            'domain': {
              label: '域名注册',
              path: '/domain/',
              banner: 'none',
            },
          },
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: '宝塔面板文档',
        logo: {
          alt: 'Site Logo',
          src: 'img/favicon.ico',
        },
        items: [
          {
            type: 'doc',
            docId: 'introduction',
            position: 'left',
            label: '文档',
          },
          {
            label: '官网',
            position: 'left',
            href: 'https://www.bt.cn/',
          },
          {
            type: 'search',
            position: 'right',
          },
          {
            type: 'docsVersionDropdown',
            position: 'right',
            dropdownActiveClassDisabled: true,
          },
          {
            href: 'https://cnb.cool/btpanel/docs',
            label: 'CNB',
            position: 'right',
          },
        ],
      },
      colorMode: {
        respectPrefersColorScheme: true,
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: '相关链接',
            items: [
              {
                label: '宝塔面板',
                href: 'https://www.bt.cn/',
              },
              {
                label: '堡塔多机管理',
                href: 'https://www.bt.cn/new/product_pc.html',
              },
            ],
          },
          {
            title: '自助工具',
            items: [
              {
                label: '网站测速',
                href: 'https://www.boce.com/',
              },
              {
                label: 'DNSPod 域名检测',
                href: 'https://tool.dnspod.cn/',
              },
              {
                label: '阿里云域名检测',
                href: 'https://boce.aliyun.com/home',
              },
            ],
          },
          {
            title: '了解更多',
            items: [
              {
                label: 'bilibili',
                href: 'https://space.bilibili.com/608082032',
              },
              {
                label: '抖音',
                href: 'https://www.douyin.com/user/MS4wLjABAAAA5vMnnyu_8jOfDapQGRMyeXRpMQnAD3NBRFiFDZWY4voyuXpnNoFM9nZ3dlB_DqKt',
              },
              {
                label: '微信视频号',
                href: 'https://www.bt.cn/static/new/images/wx-video.png',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()}  广东堡塔安全技术有限公司 |         <a href="https://beian.miit.gov.cn/" target="_blank" style="color: white;">粤ICP备17030143号</a>`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ['json', 'bash'],
      },
      mermaid: {
        theme: {light: 'neutral', dark: 'dark'},
      },
    }),
  plugins: [
    'docusaurus-plugin-zooming',
    // 正式版站点地图
    [
      '@docusaurus/plugin-sitemap',
      /** @type {import('@docusaurus/plugin-sitemap').Options} */
      ({
        id: 'sitemap-latest',
        changefreq: 'weekly',
        priority: 0.8,
        filename: 'sitemap-latest.xml',
        createSitemapItems: async (params) => {
          const { defaultCreateSitemapItems, ...rest } = params;
          const items = await defaultCreateSitemapItems(rest);
          return items.filter((item) => 
            !item.url.includes('/10.0/') && !item.url.includes('/domain/')
          );
        },
      }),
    ],
    // 10.0 稳定版站点地图
    [
      '@docusaurus/plugin-sitemap',
      /** @type {import('@docusaurus/plugin-sitemap').Options} */
      ({
        id: 'sitemap-10',
        changefreq: 'monthly',
        priority: 0.7,
        filename: 'sitemap-10.0.xml',
        createSitemapItems: async (params) => {
          const { defaultCreateSitemapItems, ...rest } = params;
          const items = await defaultCreateSitemapItems(rest);
          return items.filter((item) => item.url.includes('/10.0/'));
        },
      }),
    ],
    // 域名版站点地图
    [
      '@docusaurus/plugin-sitemap',
      /** @type {import('@docusaurus/plugin-sitemap').Options} */
      ({
        id: 'sitemap-domain',
        changefreq: 'weekly',
        priority: 0.6,
        filename: 'sitemap-domain.xml',
        createSitemapItems: async (params) => {
          const { defaultCreateSitemapItems, ...rest } = params;
          const items = await defaultCreateSitemapItems(rest);
          return items.filter((item) => item.url.includes('/domain/'));
        },
      }),
    ],
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en', 'zh'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchBarPosition: 'left',
        docsRouteBasePath: ['/'],
        docsDir: ['docs'],
        indexDocs: true,
        indexBlog: false,
        indexPages: false,
        ignoreFiles: [],
      },
    ],
    [
      '@docusaurus/plugin-google-gtag',
      {
        trackingID: 'G-XHLYG3FPPY',
      },
    ],
  ],

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],
};

module.exports = config;
