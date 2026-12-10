import { Link } from 'react-router-dom'
import type { LogoTone, LogoVariant } from './Logo'
import { Logo } from './Logo'

export function Brand({
  compact = false,
  tone = 'primary',
  variant = 'horizontal',
}: {
  compact?: boolean
  tone?: LogoTone
  variant?: LogoVariant
}) {
  return (
    <Link aria-label="Hương Xưa – về trang chủ" className={`brand ${compact ? 'brand-compact' : ''}`} to="/">
      <Logo compact={compact} tone={tone} variant={variant} />
    </Link>
  )
}
