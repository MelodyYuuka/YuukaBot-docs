import { sidebar } from "vuepress-theme-hope";
import { entryLabel, functionCategories } from "./functions.js";

export default sidebar({
  '/start': [
    {
      text: '开始',
      icon: 'signs-post',
      link: '/start/',
    },
    {
      text: '指令',
      icon: 'lightbulb',
      link: '/function/',
    },
    {
      text: 'FAQ',
      icon: 'circle-question',
      link: '/FAQ/',
    },
    {
      text: '更新日志',
      icon: 'clock',
      link: '/changelog/next'
    },
    {
      text: '更多',
      icon: 'splotch',
      link: '/about/',
    },
  ],
  '/function': [
    {
      text: '🍥概览',
      link: '/function/',
    },
    ...functionCategories.map((category) => ({
      text: category.title,
      link: `/function/${category.id}/`,
      prefix: `/function/${category.id}/`,
      collapsible: true,
      children: category.sections.flatMap((section) =>
        section.items.map((entry) => ({
          text: entryLabel(entry),
          link: entry.link,
        })),
      ),
    })),
  ],
  '/FAQ': [
    {
      text: '开始',
      icon: 'signs-post',
      link: '/start/',
    },
    {
      text: '指令',
      icon: 'lightbulb',
      link: '/function/',
    },
    {
      text: 'FAQ',
      icon: 'circle-question',
      link: '/FAQ/',
    },
    {
      text: '更新日志',
      icon: 'clock',
      link: '/changelog/next'
    },
    {
      text: '更多',
      icon: 'splotch',
      link: '/about/',
    },
  ],
  '/about': [
    {
      text: '关于',
      collapsible: false,
      children: [
        '/about/',
        '/about/instructions.md',
      ]
    },
    {
      text: '贡献指南',
      collapsible: false,
      children: [
        '/about/contribute/',
        '/about/contribute/zh_style.md',
        '/about/contribute/md_style.md',
        '/about/contribute/md_grammar.md',
      ]
    },
    {
      text: '术语表',
      collapsible: false,
      link: '/about/glossary.html',
    },
    {
      text: 'Bot 列表',
      collapsible: false,
      link: '/about/botlist.html',
    },
    {
      text: '赞助',
      collapsible: false,
      link: '/about/sponsor.html',
    },
  ],
  '/changelog': [
    {
      text: '更新日志',
      collapsible: false,
      prefix: "/changelog/",
      children: [
        'next.md',
        'v6.11.md',
        'v6.10.0.md',
        'v6.9.0.md',
        'v6.8.0.md',
        'v6.7.0.md',
        'v6.6.0.md',
        'v6.5.0.md',
        'v6.4.0.md',
        'v6.3.0.md',
        'v6.2.0.md',
        'v6.1.0.md',
        'v6.0.0.md',
        'v6.0.0-rc4.md',
        'v6.0.0-rc3.md',
        'v6.0.0-rc2.md',
        'v6.0.0-rc1.md',
        'v6.0.0-beta23.md',
      ]
    },
  ]
});
