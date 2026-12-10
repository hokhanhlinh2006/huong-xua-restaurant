import lotusDark from '../assets/brand/lotus-dark.svg'
import lotusLight from '../assets/brand/lotus-light.svg'
import lotusPrimary from '../assets/brand/lotus-primary.svg'

export type LogoVariant = 'horizontal' | 'stacked' | 'symbol'
export type LogoTone = 'primary' | 'dark' | 'light'

const symbolByTone: Record<LogoTone, string> = {
  primary: lotusPrimary,
  dark: lotusDark,
  light: lotusLight,
}

export function Logo({
  variant = 'horizontal',
  tone = 'primary',
  compact = false,
  className = '',
}: {
  variant?: LogoVariant
  tone?: LogoTone
  compact?: boolean
  className?: string
}) {
  return (
    <span
      className={`logo-lockup logo-lockup-${variant} logo-tone-${tone} ${compact ? 'logo-compact' : ''} ${className}`.trim()}
      data-tone={tone}
    >
      <img className="logo-symbol" src={symbolByTone[tone]} alt="" aria-hidden="true" />
      {variant !== 'symbol' && (
        <span className="logo-copy">
          <strong>HƯƠNG XƯA</strong>
          {!compact && <small>Hương vị xưa – Trọn vẹn hôm nay.</small>}
        </span>
      )}
    </span>
  )
}
