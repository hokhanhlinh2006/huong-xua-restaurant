import { ArrowDownUp, Search, SlidersHorizontal, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { DishCard } from '../components/DishCard'
import { EmptyState } from '../components/Overlays'
import { useApp } from '../context/useApp'

function normalizeText(value: string) {
  return value
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
}

export function MenuPage() {
  const { menu, categories } = useApp()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('default')
  const selectedCategory = params.get('category') ?? 'all'
  const publicMenu = menu.filter((item) => item.visible)

  const filtered = useMemo(() => {
    const needle = normalizeText(query.trim())
    return publicMenu
      .filter((item) => selectedCategory === 'all' || item.categoryId === selectedCategory)
      .filter((item) => !needle || normalizeText(`${item.name} ${item.code}`).includes(needle))
      .sort((a, b) => sort === 'price-asc'
        ? a.price - b.price
        : sort === 'price-desc'
          ? b.price - a.price
          : 0)
  }, [publicMenu, query, selectedCategory, sort])

  const chooseCategory = (categoryId: string) => {
    const next = new URLSearchParams(params)
    if (categoryId === 'all') next.delete('category')
    else next.set('category', categoryId)
    setParams(next, { replace: true })
  }

  return (
    <div className="menu-page page-wrap">
      <div className="menu-hero">
        <div>
          <span className="eyebrow">THỰC ĐƠN HƯƠNG XƯA</span>
          <h1>Vị thân quen,<br /><em>chọn theo cách bạn thích.</em></h1>
          <p>Khám phá thực đơn Việt với 38 món mẫu thuộc 8 danh mục. Giá trong prototype là giá demo theo SRS v1.0.</p>
        </div>
        <div className="menu-hero-mark"><span>38</span><small>MÓN DEMO<br />TỪ SRS v1.0</small></div>
      </div>

      <div className="menu-controls">
        <div className="menu-search">
          <Search size={19} />
          <input
            aria-label="Tìm món theo tên hoặc mã"
            placeholder="Bạn đang muốn ăn món gì?"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && <button className="clear-search" aria-label="Xóa tìm kiếm" onClick={() => setQuery('')}><X size={15} /></button>}
        </div>
        <label className="sort-control">
          <ArrowDownUp size={16} />
          <span>Sắp xếp</span>
          <select aria-label="Sắp xếp theo giá" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="default">Mặc định</option>
            <option value="price-asc">Giá tăng dần</option>
            <option value="price-desc">Giá giảm dần</option>
          </select>
        </label>
      </div>

      <div className="category-filter">
        <span className="filter-label"><SlidersHorizontal size={15} /> DANH MỤC</span>
        <div className="filter-chips">
          <button className={selectedCategory === 'all' ? 'filter-chip active' : 'filter-chip'} onClick={() => chooseCategory('all')}>Tất cả <small>{publicMenu.length}</small></button>
          {categories.map((category) => (
            <button
              className={selectedCategory === category.id ? 'filter-chip active' : 'filter-chip'}
              key={category.id}
              onClick={() => chooseCategory(category.id)}
            >
              {category.name}
              <small>{publicMenu.filter((item) => item.categoryId === category.id).length}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="menu-results">
        <div className="results-caption">
          <span>{filtered.length} món được tìm thấy</span>
          {query && <span className="search-result-label">cho “{query}”</span>}
        </div>
        {filtered.length ? (
          <div className="dish-grid">
            {filtered.map((item) => <DishCard key={item.code} item={item} categories={categories} />)}
          </div>
        ) : (
          <EmptyState
            title="Chưa tìm thấy món phù hợp"
            description="Thử một từ khóa khác hoặc chọn lại danh mục để khám phá thực đơn."
            action={<button className="button button-outline" onClick={() => { setQuery(''); chooseCategory('all') }}>Xem tất cả món</button>}
          />
        )}
      </div>
      <p className="menu-data-note">Ảnh minh họa; thông tin nguyên liệu, dị ứng và khẩu phần ngoài dữ liệu đã xác nhận sẽ không được suy đoán.</p>
    </div>
  )
}
