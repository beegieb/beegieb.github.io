export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export const SITE = {
  name: 'Miroslaw Horbal',
  handle: 'beegieb',
  title: 'Miroslaw Horbal',
  tagline: 'Machine learning, research notes, and open-source software.',
  description:
    'Personal website of Miroslaw Horbal — writing, research projects, and open-source machine learning repositories.',
  location: 'Cambridge, UK',
  url: 'https://beegieb.github.io',
  githubUrl: 'https://github.com/beegieb',
  soundcloudUrl: 'https://soundcloud.com/miro-h-electronic',
  email: 'miroslaw.horbal@gmail.com',
  // Optional: add Google Scholar, X/Twitter, LinkedIn, etc.
  socials: [
    { label: 'GitHub', href: 'https://github.com/beegieb', external: true },
    { label: 'SoundCloud', href: 'https://soundcloud.com/miro-h-electronic', external: true },
    { label: 'Email', href: 'mailto:miroslaw.horbal@gmail.com', external: false },
    { label: 'RSS', href: '/rss.xml', external: false },
  ] satisfies SocialLink[],
  nav: [
    { label: 'Blog', href: '/blog' },
    { label: 'Research', href: '/research' },
    { label: 'Open Source', href: '/open-source' },
    { label: 'About', href: '/about' },
  ] satisfies NavItem[],
} as const;
