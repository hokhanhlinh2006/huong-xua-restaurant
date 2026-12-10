import { ArrowUpRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/useApp'
import type { Category, MenuItem } from '../types'
import { formatMoney } from '../utils/format'
import { FoodImage } from './Media'

export function DishCard({
  item,
  categories,
  compact = false,
  demoFeature = false,
  imagePending = false,
  description,
  imageAlt,
}: {
  item: MenuItem
  categories: Category[]
  compact?: boolean
  demoFeature?: boolean
  imagePending?: boolean
  description?: string
  imageAlt?: string
}) {
  const { addToCart } = useApp()
  const category = categories.find((entry) => entry.id === item.categoryId)
  const resolvedImageAlt = imageAlt ?? `Ảnh minh họa danh mục ${category?.name ?? 'món ăn'}`

  return (
    <article className={`dish-card ${compact ? 'dish-card-compact' : ''}`}>
      <Link
        to={`/menu/${encodeURIComponent(item.code)}`}
        className="dish-photo-link"
        aria-label={`Xem chi tiết ${item.name}${imagePending ? '; ảnh thật đang chờ bổ sung' : '; ảnh chỉ mang tính minh họa'}`}
      >
        {imagePending ? (
          <div className="dish-photo-placeholder" role="img" aria-label={resolvedImageAlt}>
            <span className="placeholder-mark"><span /></span>
            <small>ẢNH ĐÚNG MÓN ĐANG CHỜ BỔ SUNG</small>
          </div>
        ) : (
          <FoodImage src={item.imageUrl} alt={resolvedImageAlt} className="dish-photo" />
        )}
        {demoFeature && !imagePending && <span className="photo-caption">GỢI Ý MINH HỌA</span>}
        {!item.available && <span className="photo-status">Tạm hết</span>}
        <span className="photo-open" aria-hidden="true"><ArrowUpRight size={17} /></span>
      </Link>
      <div className="dish-card-body">
        <div className="dish-meta">
          <span>{category?.name ?? 'Danh mục demo'}</span>
          <span>{item.code}</span>
        </div>
        <Link to={`/menu/${encodeURIComponent(item.code)}`} className="dish-name">
          {item.name}
        </Link>
        {description && <p className="dish-summary">{description}</p>}
        <div className="dish-card-bottom">
          <div className="dish-price">
            <strong>{formatMoney(item.price)}</strong>
            {item.unit && <small>/ {item.unit}</small>}
          </div>
          <button
            type="button"
            className="icon-button add-dish"
            aria-label={`Thêm ${item.name} vào giỏ`}
            disabled={!item.available || !item.visible}
            onClick={() => addToCart(item.code)}
          >
            <Plus size={19} />
          </button>
        </div>
      </div>
    </article>
  )
}
