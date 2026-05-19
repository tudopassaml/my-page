import type { SiteContent } from '../types/site'

export const siteContent: SiteContent = {
  hero: {
    eyebrow: '视频剪辑 · 视觉叙事',
    title: '以节奏、情绪与氛围推动画面的剪辑表达。',
    description:
      '这里展示音乐影像、品牌短片、预告片与短视频剪辑作品，整体风格偏暗色、电影感与流畅节奏。',
    primaryCtaLabel: '查看作品',
    secondaryCtaLabel: '联系我',
    panelLabel: '精选展示',
    panelTitle: '聚焦节奏控制、情绪推进与更具质感的画面完成度。',
    panelDescription: '这里后续可以替换成你的 Showreel 海报，或者一段轻量循环的预览视频。',
  },
  selectedWorks: {
    eyebrow: '精选作品',
    title: '以更快速的浏览方式呈现完整的视觉气质与作品层次。',
    description:
      '当前版本使用的是示例文案和占位素材，后续你只需要替换成自己的海报图、预览视频和外部播放链接即可，无需改动整体布局。',
  },
  about: {
    eyebrow: '关于我',
    title: '围绕节奏、控制力与氛围感建立画面表达。',
    description:
      '这一部分建议保持简洁，用来介绍你的个人定位、擅长的项目类型，以及别人可以从你的作品里感受到的风格特征。',
    body:
      '我的剪辑偏向用节奏推进情绪，用画面组织建立氛围，在视觉表达上保持克制、干净与更强的电影感。当前页面结构已经搭好，你后续只需要替换成自己的姓名、简介、真实项目内容和外部作品链接即可。',
    capabilities: ['电影感剪辑', '品牌短片', '音乐视频', '预告片', '短视频内容', '成片精修'],
  },
  workflow: {
    eyebrow: '工作方式',
    title: '用更清晰的流程承载更完整的影像表达。',
    description:
      '如果你希望这个网站同时具备对外介绍能力，这一部分可以用来说明你对剪辑、修改反馈与最终交付的基本工作方式。',
    steps: [
      {
        index: '01',
        title: '节奏设计',
        description: '围绕情绪起伏、停顿与释放来组织画面结构与剪辑节拍。',
      },
      {
        index: '02',
        title: '视觉克制',
        description: '通过更准确的镜头选择、运动控制与画面留白维持高级感。',
      },
      {
        index: '03',
        title: '成片交付',
        description: '兼顾平台适配、品牌表达与观看体验，让成片更完整统一。',
      },
    ],
  },
  contact: {
    eyebrow: '联系',
    title: '可承接合作项目与定制剪辑内容。',
    description:
      '这里可以替换成你的真实联系方式、社交平台链接，以及你希望对方优先联系你的方式。',
  },
}
