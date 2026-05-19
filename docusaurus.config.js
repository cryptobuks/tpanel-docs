// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const themes = require('prism-react-renderer').themes;
const lightCodeTheme = themes.github;
const darkCodeTheme = themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: '宝塔面板（BT Panel）官方文档',
  tagline: '宝塔面板 BT Panel 官方文档中心 — 安全高效的 Linux/Windows 服务器运维管理面板',
  url: 'https://docs.bt.cn',
  baseUrl: '/',
  onBrokenLinks: 'warn',
  favicon: 'img/favicon.ico',

  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'keywords',
        content: '宝塔面板,BT Panel,宝塔Linux面板,宝塔Windows面板,堡塔,堡塔域名,服务器运维,服务器管理面板,Linux 面板,Nginx 管理,MySQL 管理,SSL 证书,Docker 管理,宝塔面板文档,bt.cn',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'description',
        content: '宝塔面板（BT Panel）官方文档中心 — 一款简单易用的 Linux/Windows 服务器运维管理面板，提供网站、数据库、FTP、SSL、防火墙、Docker、监控、计划任务与一键部署等能力。涵盖宝塔 Linux 面板、Windows 面板、堡塔域名服务的安装、使用、API、FAQ 与实战教程。',
      },
    },
    {
      tagName: 'meta',
      attributes: { name: 'application-name', content: '宝塔面板（BT Panel）' },
    },
    {
      tagName: 'meta',
      attributes: { property: 'og:site_name', content: '宝塔面板（BT Panel）官方文档' },
    },
    {
      tagName: 'meta',
      attributes: { property: 'og:type', content: 'website' },
    },
    {
      tagName: 'meta',
      attributes: { property: 'og:locale', content: 'zh_CN' },
    },
    // 显式声明品牌 = 服务器运维管理面板，避免被误解为 BitTorrent
    {
      tagName: 'meta',
      attributes: {
        name: 'subject',
        content: '宝塔面板（BT Panel）— 服务器运维管理面板（非 BitTorrent / 非 BT 下载工具）',
      },
    },
    // 站点级 Organization 结构化数据
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': 'https://www.bt.cn/#organization',
        name: '宝塔面板',
        alternateName: ['BT Panel', '宝塔', '堡塔', '广东堡塔安全技术有限公司'],
        url: 'https://www.bt.cn/',
        logo: 'https://www.bt.cn/static/new/images/logo.png',
        description:
          '宝塔面板（BT Panel）是一款简单易用的 Linux/Windows 服务器运维管理面板，提供网站、数据库、FTP、SSL、防火墙、Docker、监控、计划任务与一键部署等能力。',
        foundingDate: '2017-03-06',
        sameAs: [
          'https://www.bt.cn/',
          'https://docs.bt.cn/',
          'https://www.bt.cn/bbs/',
          'https://space.bilibili.com/608082032',
          'https://cnb.cool/btpanel/docs',
        ],
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'CN',
          addressRegion: '广东省',
          addressLocality: '东莞市',
          streetAddress: '南城街道黄金路1号天安数码城6栋8单元106室',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+86-769-23030556',
            contactType: 'customer support',
            email: 'support@bt.cn',
            areaServed: 'CN',
            availableLanguage: ['zh-Hans'],
          },
        ],
      }),
    },
    // 站点级 WebSite 结构化数据（含搜索行为）
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': 'https://docs.bt.cn/#website',
        url: 'https://docs.bt.cn/',
        name: '宝塔面板（BT Panel）官方文档',
        inLanguage: 'zh-Hans',
        description:
          '宝塔面板（BT Panel）官方文档中心，覆盖 Linux 面板、Windows 面板、堡塔域名服务、相关插件与实战教程。',
        publisher: { '@id': 'https://www.bt.cn/#organization' },
      }),
    },
    // SoftwareApplication 结构化数据，明确品牌实体类别
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: '宝塔面板',
        alternateName: ['BT Panel'],
        applicationCategory: 'ServerManagement',
        applicationSubCategory: 'Web Hosting Control Panel',
        operatingSystem: ['Linux', 'Windows Server'],
        url: 'https://www.bt.cn/',
        downloadUrl: 'https://www.bt.cn/new/download.html',
        author: { '@id': 'https://www.bt.cn/#organization' },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'CNY',
        },
        description:
          '宝塔面板（BT Panel）是一款 Linux/Windows 服务器运维管理面板，可视化管理网站、数据库、FTP、SSL、防火墙、Docker、监控与计划任务。',
      }),
    },
  ],
  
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
          {
            href: 'https://cnb.cool/btpanel/docs/-/issues/new/choose',
            label: '文档反馈',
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
            title: '参与贡献',
            items: [
              {
                label: '文档反馈（提交 Issue）',
                href: 'https://cnb.cool/btpanel/docs/-/issues/new/choose',
              },
              {
                label: '查看已有反馈',
                href: 'https://cnb.cool/btpanel/docs/-/issues',
              },
              {
                label: '文档仓库（CNB）',
                href: 'https://cnb.cool/btpanel/docs',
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
    require.resolve('./plugins/docusaurus-plugin-llm-docs'),
    // btci 重定向到 btcli，兼容已收录的 SEO 链接
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {
            from: '/getting-started/btci-interactive-tool',
            to: '/getting-started/btcli-interactive-tool',
          },
          {
            from: '/user-guide/docker/conmanger',
            to: '/user-guide/docker/conmanager',
          },
          {
            from: '/user-guide/database/mysql/root-paas-change',
            to: '/user-guide/database/mysql/root-pass-change',
          },
          {
            from: '/practical-tutorials/ssl-multi-platform-sync',
            to: '/practical-tutorials/ssl-multi-platform-deployment',
          },
        ],
      },
    ],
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
            !item.url.includes('/10.0/') && !item.url.includes('/domain/') && !item.url.includes('/tags') && !item.url.includes('/category/')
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
