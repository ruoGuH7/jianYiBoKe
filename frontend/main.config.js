export default {
  site: {
    title: '若谷的个人主页',
    icon: '/assets/avatar.jpg',
    background: '/assets/site-bg.png',
    useSpecialLightPalette: false,
    useSpecialDarkPalette: false
  },
  author: {
    name: '若谷',
    avatar: '/assets/avatar.jpg',
    intro: '你好，我是若谷，学习java的爱好者 | Trust The Process.',
    aiPortrait: '/assets/portrait.png',
    mbti: 'INTJ',
    aboutMeintro:
      '河南人，Java ，正在把 所学的知识一点点写进这座博客。喜欢把复杂问题拆开，也喜欢把学到的内容整理成可以复用的笔记。'
  },
  navLinks: [
    { name: '首页', url: '/' },
    { name: '社交', url: '#socials' },
    { name: '文章', url: '/articles' },
    { name: '关于我', url: '/about' }
  ],
  blog: {
    url: '/articles',
    rssFeed: '',
    randomCoverApi: ''
  },
  socials: [
    {
      name: 'Bilibili',
      label: 'Videos',
      icon: '/assets/icons/bilibili-line.svg',
      url: 'https://space.bilibili.com/'
    },
    {
      name: '163Music',
      label: 'Music',
      icon: '/assets/icons/MdiMusicClefTreble.svg',
      url: 'https://music.163.com/'
    }
  ],
  footer: {
    icp: '',
    copyright: '© 2026 若谷. All rights reserved.',
    email: 'hello@example.com',
    links: [
      {
        name: 'Email',
        icon: '/assets/icons/mail-line.svg',
        url: 'mailto:hello@example.com'
      },
      {
        name: 'GitHub',
        icon: '/assets/icons/github-line.svg',
        url: 'https://github.com/'
      }
    ]
  }
}
