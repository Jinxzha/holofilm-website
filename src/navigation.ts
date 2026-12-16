import { getPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Products',
      links: [
        { text: 'All products', href: getPermalink('/products') },
        { text: 'A Series — All-in-One', href: getPermalink('/products#a-series') },
        { text: 'M Series — LED Panels', href: getPermalink('/products#m-series') },
        { text: 'P Series — LED Poster', href: getPermalink('/products#p-series') },
        { text: 'F Series — Hanging', href: getPermalink('/products#f-series') },
        { text: 'S Series — Cabinet', href: getPermalink('/products#s-series') },
      ],
    },
    {
      text: 'Solutions',
      links: [
        { text: 'All solutions', href: getPermalink('/solutions') },
        { text: 'Store windows', href: getPermalink('/solutions#retail') },
        { text: 'Glass balustrades', href: getPermalink('/solutions#balustrade') },
        { text: 'Commercial atriums', href: getPermalink('/solutions#atrium') },
        { text: 'Glass curtain walls', href: getPermalink('/solutions#curtain-wall') },
        { text: 'Exhibitions & showrooms', href: getPermalink('/solutions#exhibition') },
        { text: 'Rental & staging', href: getPermalink('/solutions#rental') },
      ],
    },
    { text: 'Cases', href: getPermalink('/cases') },
    { text: 'News', href: getPermalink('/news') },
    {
      text: 'Company',
      links: [
        { text: 'About us', href: getPermalink('/about') },
        { text: 'Manufacturing', href: getPermalink('/about#factory') },
        { text: 'Contact', href: getPermalink('/contact') },
      ],
    },
  ],
  actions: [{ text: 'Get a quote', href: getPermalink('/contact') }],
};

export const footerData = {
  links: [
    {
      title: 'Products',
      links: [
        { text: 'A Series', href: getPermalink('/products#a-series') },
        { text: 'M Series', href: getPermalink('/products#m-series') },
        { text: 'P Series', href: getPermalink('/products#p-series') },
        { text: 'F Series', href: getPermalink('/products#f-series') },
        { text: 'S Series', href: getPermalink('/products#s-series') },
      ],
    },
    {
      title: 'Solutions',
      links: [
        { text: 'Store windows', href: getPermalink('/solutions#retail') },
        { text: 'Glass balustrades', href: getPermalink('/solutions#balustrade') },
        { text: 'Curtain walls', href: getPermalink('/solutions#curtain-wall') },
        { text: 'Exhibitions', href: getPermalink('/solutions#exhibition') },
        { text: 'Rental & staging', href: getPermalink('/solutions#rental') },
      ],
    },
    {
      title: 'Explore',
      links: [
        { text: 'Project cases', href: getPermalink('/cases') },
        { text: 'News', href: getPermalink('/news') },
        { text: 'Why HOLOFILM', href: getPermalink('/#why') },
        { text: 'Manufacturing', href: getPermalink('/about#factory') },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'About us', href: getPermalink('/about') },
        { text: 'Contact', href: getPermalink('/contact') },
        { text: 'Get a quote', href: getPermalink('/contact') },
      ],
    },
  ],
  secondaryLinks: [{ text: 'Privacy Policy', href: getPermalink('/privacy') }],
  socialLinks: [{ ariaLabel: 'Email', icon: 'tabler:mail', href: 'mailto:hello@holofilm.example' }],
  footNote: `
    © 2026 HOLOFILM. Holographic invisible screens, made for glass.
  `,
};
