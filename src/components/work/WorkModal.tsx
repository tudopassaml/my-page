import { useEffect, useMemo, useState } from 'react'
import { X } from 'lucide-react'
import type { WorkItem } from '../../types/work'

interface WorkModalProps {
  work: WorkItem | null
  onClose: () => void
}

export function WorkModal({ work, onClose }: WorkModalProps) {
  const [showFullVideo, setShowFullVideo] = useState(false)

  useEffect(() => {
    if (!work) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [work, onClose])

  useEffect(() => {
    setShowFullVideo(false)
  }, [work])

  const embedTitle = useMemo(() => {
    if (!work) return ''
    return `${work.title} 完整视频`
  }, [work])

  if (!work) return null

  const hasEmbed = work.fullVideoPlatform === 'youtube' || work.fullVideoPlatform === 'vimeo'
  const shouldShowInlineVideo = work.fullVideoPlatform === 'local' && work.previewVideo

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="work-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="关闭弹窗">
          <X size={20} />
        </button>

        <div className="modal-media">
          {showFullVideo && hasEmbed && work.fullVideoUrl ? (
            <iframe
              src={work.fullVideoUrl}
              title={embedTitle}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          ) : shouldShowInlineVideo ? (
            <video src={work.previewVideo} poster={work.poster} controls autoPlay muted playsInline />
          ) : work.previewVideo ? (
            <video src={work.previewVideo} poster={work.poster} autoPlay muted loop playsInline controls={false} />
          ) : (
            <img src={work.poster} alt={work.title} />
          )}
        </div>

        <div className="modal-content">
          <div className="modal-copy">
            <span>{work.category}</span>
            <h3 id="work-modal-title">{work.title}</h3>
            <p>{work.summary}</p>
          </div>

          <div className="modal-meta-grid">
            <div>
              <span>年份</span>
              <strong>{work.year}</strong>
            </div>
            <div>
              <span>职责</span>
              <strong>{work.role.join(', ')}</strong>
            </div>
            <div>
              <span>标签</span>
              <strong>{work.tags.join(', ')}</strong>
            </div>
            <div>
              <span>工具</span>
              <strong>{work.tools?.join(', ') ?? '这里可以替换成你的常用软件'}</strong>
            </div>
          </div>

          {hasEmbed && !showFullVideo ? (
            <button type="button" className="primary-link modal-trigger" onClick={() => setShowFullVideo(true)}>
              观看完整视频
            </button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
