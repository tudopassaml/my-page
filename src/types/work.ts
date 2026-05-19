export type VideoPlatform = 'youtube' | 'vimeo' | 'local' | null

export interface WorkItem {
  id: string
  title: string
  year: string
  category: string
  tags: string[]
  role: string[]
  summary: string
  thumbnail: string
  poster: string
  previewVideo?: string
  fullVideoPlatform: VideoPlatform
  fullVideoUrl?: string
  embedId?: string
  featured?: boolean
  tools?: string[]
}
