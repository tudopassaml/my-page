import type { WorkItem } from '../types/work'

export const works: WorkItem[] = [
  {
    id: 'midnight-pulse',
    title: '夜脉',
    year: '2026',
    category: '音乐视频',
    tags: ['氛围感', '表演', '调色'],
    role: ['粗剪', '节奏设计', '成片精修'],
    summary: '以夜色与节拍为核心，用更明确的反差、停顿与推进组织整体观看节奏。',
    thumbnail:
      'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80',
    poster:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
    previewVideo: 'https://www.w3schools.com/html/mov_bbb.mp4',
    fullVideoPlatform: 'vimeo',
    fullVideoUrl: 'https://player.vimeo.com/video/76979871',
    featured: true,
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
  },
  {
    id: 'glass-horizon',
    title: '玻璃边界',
    year: '2025',
    category: '品牌短片',
    tags: ['高级感', '产品', '动态表达'],
    role: ['创意剪辑', '节奏控制', '最终交付'],
    summary: '整体处理偏克制，通过镜头选择、产品细节与节奏呼吸维持更干净的电影感。',
    thumbnail:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
    poster:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80',
    previewVideo: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    fullVideoPlatform: 'youtube',
    fullVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tools: ['Premiere Pro', 'After Effects'],
  },
  {
    id: 'afterglow-run',
    title: '余晖疾行',
    year: '2025',
    category: '短视频企划',
    tags: ['竖屏剪辑', '生活方式', '快节奏交付'],
    role: ['剪辑', '多版本输出'],
    summary: '面向短视频传播场景，强调更直接的节奏抓取、轮廓塑造与情绪承接。',
    thumbnail:
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80',
    poster:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1400&q=80',
    fullVideoPlatform: 'local',
    previewVideo: 'https://www.w3schools.com/html/movie.mp4',
    tools: ['Premiere Pro'],
  },
  {
    id: 'signal-flare',
    title: '信号余烬',
    year: '2024',
    category: '预告片',
    tags: ['预告', '叙事', '张力'],
    role: ['结构设计', '预告片剪辑', '图形节奏'],
    summary: '围绕压迫感与释放感推进画面层次，让预告在更短时间内建立足够的情绪张力。',
    thumbnail:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80',
    poster:
      'https://images.unsplash.com/photo-1499364615650-ec38552f4f34?auto=format&fit=crop&w=1400&q=80',
    previewVideo: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    fullVideoPlatform: 'vimeo',
    fullVideoUrl: 'https://player.vimeo.com/video/22439234',
    tools: ['Premiere Pro', 'After Effects', 'Photoshop'],
  },
]
