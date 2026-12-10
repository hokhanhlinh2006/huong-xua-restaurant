import { useState } from 'react'
import { Soup } from 'lucide-react'

export function FoodImage({
  src,
  alt,
  className = '',
  priority = false,
}: {
  src: string
  alt: string
  className?: string
  priority?: boolean
}) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`food-fallback ${className}`} role="img" aria-label={`${alt} – ảnh minh họa không tải được`}>
        <span className="fallback-plate"><Soup size={36} strokeWidth={1.2} /></span>
        <small>HÌNH ẢNH MINH HỌA</small>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
