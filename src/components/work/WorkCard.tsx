import { useEffect, useRef, useState } from 'react'
import type { WorkItem } from '../../types/work'

interface WorkCardProps {
  work: WorkItem
  onOpen: (work: WorkItem) => void
}

export function WorkCard({ work, onOpen }: WorkCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isHovered) {
      void video.play().catch(() => undefined)
      return
    }

    video.pause()
    video.currentTime = 0
  }, [isHovered])

  return (
    <button
      type="button"
      className="work-card"
      onClick={() => onOpen(work)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={`Open ${work.title}`}
    >
      <div className="work-media">
        <img src={work.thumbnail} alt={work.title} loading="lazy" />
        {work.previewVideo ? (
          <video
            ref={videoRef}
            className="work-preview"
            src={work.previewVideo}
            muted
            loop
            playsInline
            preload="metadata"
            poster={work.poster}
          />
        ) : null}
      </div>
      <div className="work-overlay">
        <span>{work.category}</span>
        <h3>{work.title}</h3>
        <p>{work.summary}</p>
        <div className="work-meta">
          <strong>{work.year}</strong>
          <small>{work.role.join(' · ')}</small>
        </div>
      </div>
    </button>
  )
}
