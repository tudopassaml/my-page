import type { ContactLink, NavigationItem } from '../types/site'

export const brand = 'YU'

export const navigation: NavigationItem[] = [
  { href: '#works', label: '作品' },
  { href: '#about', label: '关于我' },
  { href: '#contact', label: '联系' },
]

export const contactLinks: ContactLink[] = [
  { label: '邮箱', value: 'yourname@email.com', href: 'mailto:yourname@email.com' },
  { label: '社交平台', value: '@yourhandle', href: 'https://instagram.com' },
  { label: '作品频道', value: 'Vimeo / 视频主页', href: 'https://vimeo.com' },
]
