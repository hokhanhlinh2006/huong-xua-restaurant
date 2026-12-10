import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays, Check,
  ChevronDown, CircleAlert, ClipboardList, CreditCard, Edit3, Eye, EyeOff,
  Filter, MoreHorizontal, Plus, Search, ShieldCheck, ShoppingBag, Users, X,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EmptyState, Modal } from '../components/Overlays'
import { useApp } from '../context/useApp'
import { revenueByDay, seedCustomers } from '../data/demoData'
import { getCategoryImage } from '../data/menu'
import { paymentService } from '../services/paymentService'
import type { Category, DemoOrder, IngredientEntry, MenuItem, OrderStatus } from '../types'
import { formatDateTime, formatMoney, orderStatusLabel, paymentStatusLabel } from '../utils/format'

const statusClass = (status: OrderStatus) => `status-pill status-${status.toLowerCase()}`
const orderNext: Partial<Record<OrderStatus, OrderStatus>> = {
  PENDING: 'CONFIRMED',
  CONFIRMED: 'PREPARING',
  PREPARING: 'READY',
  READY: 'COMPLETED',
}

export function AdminDashboardPage() {
  const { orders, menu } = useApp()
  const activeOrders = orders.filter((order) => !['COMPLETED', 'CANCELLED'].includes(order.status)).length
  const sales = orders.filter((order) => order.paymentStatus === 'PAID').reduce(
    (sum, order) => sum + order.items.reduce((lineSum, item) => lineSum + item.unitPrice * item.quantity, 0),
    0,
  )

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div><span className="eyebrow">THỨ HAI · TỔNG QUAN DEMO</span><h1>Chào buổi sáng.</h1><p>Dưới đây là một bức tranh mẫu về hoạt động nhà hàng.</p></div>
        <div className="admin-heading-actions"><span className="date-chip"><CalendarDays size={15} /> 7 ngày gần nhất</span><span className="demo-pill"><i /> SAMPLE DATA</span></div>
      </div>
      <div className="metric-grid">
        <MetricCard title="Doanh thu demo" value={sales ? formatMoney(sales) : '12.840.000 ₫'} caption="So với tuần trước" change="+8,2%" positive icon={CreditCard} />
        <MetricCard title="Tổng đơn hàng" value={String(orders.length + 28)} caption="Đơn trong tuần demo" change="+12,4%" positive icon={ClipboardList} />
        <MetricCard title="Đơn đang xử lý" value={String(activeOrders)} caption="Cần theo dõi hôm nay" icon={ShoppingBag} />
        <MetricCard title="Khách hàng" value="248" caption="Tài khoản demo" change="+4,6%" positive icon={Users} />
      </div>
      <div className="dashboard-grid">
        <section className="admin-card revenue-card">
          <div className="admin-card-heading"><div><span className="eyebrow">DOANH THU · DỮ LIỆU MẪU</span><h2>Nhịp điệu tuần này</h2></div><button className="select-like">Tuần này <ChevronDown size={15} /></button></div>
          <div className="revenue-total"><strong>12.840.000 ₫</strong><span className="trend-positive"><ArrowUpRight size={15} /> 8,2%</span></div>
          <div className="chart-wrap" aria-label="Biểu đồ doanh thu demo theo ngày">
            <div className="chart-y-labels"><span>10tr</span><span>7,5tr</span><span>5tr</span><span>2,5tr</span><span>0</span></div>
            <svg viewBox="0 0 680 220" preserveAspectRatio="none" role="img" aria-label="Biểu đồ đường doanh thu demo">
              <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#b9955d" stopOpacity=".25" /><stop offset="100%" stopColor="#b9955d" stopOpacity="0" /></linearGradient></defs>
              {[25, 68, 111, 154, 197].map((y) => <line key={y} x1="0" x2="680" y1={y} y2={y} stroke="#ece8df" strokeDasharray="4 6" />)}
              <path d="M12,145 C45,134 54,111 110,120 S169,95 210,105 S266,130 306,90 S366,108 402,75 S466,97 502,58 S560,77 594,40 S646,58 668,26 L668,210 L12,210 Z" fill="url(#chartFill)" />
              <path d="M12,145 C45,134 54,111 110,120 S169,95 210,105 S266,130 306,90 S366,108 402,75 S466,97 502,58 S560,77 594,40 S646,58 668,26" fill="none" stroke="#9e7b49" strokeWidth="3" strokeLinecap="round" />
              <circle cx="502" cy="58" r="5" fill="#fff" stroke="#9e7b49" strokeWidth="3" />
            </svg>
            <div className="chart-x-labels">{revenueByDay.map((day) => <span key={day.label}>{day.label}</span>)}</div>
          </div>
          <div className="chart-caption"><span><i /> Doanh thu đã xác nhận</span><span>Không phải dữ liệu giao dịch thật</span></div>
        </section>
        <section className="admin-card bestsellers-card">
          <div className="admin-card-heading"><div><span className="eyebrow">MÓN ĐƯỢC QUAN TÂM · DEMO</span><h2>Gợi ý nổi bật</h2></div><button className="icon-button quiet" aria-label="Tùy chọn"><MoreHorizontal size={18} /></button></div>
          <div className="bestseller-list">
            {menu.slice(4, 8).map((item, index) => (
              <div className="bestseller-row" key={item.code}>
                <span className="rank">{String(index + 1).padStart(2, '0')}</span>
                <img src={item.imageUrl} alt="" onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} />
                <span className="bestseller-name"><strong>{item.name}</strong><small>{item.code} · dữ liệu món mẫu</small></span>
                <span className="bestseller-count">{[32, 27, 21, 18][index]}<small>đơn*</small></span>
              </div>
            ))}
          </div>
          <p className="subtle-footnote">* Số liệu hiển thị minh họa, không lấy từ giao dịch.</p>
        </section>
      </div>
      <section className="admin-card recent-orders-card">
        <div className="admin-card-heading"><div><span className="eyebrow">CẬP NHẬT GẦN ĐÂY</span><h2>Đơn hàng gần đây</h2></div><Link className="admin-text-link" to="/admin/orders">Tất cả đơn <ArrowRight size={15} /></Link></div>
        <OrderTable orders={orders.slice(0, 5)} compact />
      </section>
      <div className="admin-bottom-grid">
        <section className="admin-note-card"><span className="note-icon"><ShieldCheck size={18} /></span><div><strong>Quyền truy cập được mô phỏng</strong><p>Role selector trong prototype chỉ để xem giao diện, không thay thế Spring Security.</p></div></section>
        <section className="admin-note-card"><span className="note-icon"><CircleAlert size={18} /></span><div><strong>Thông tin nhà hàng</strong><p>Không có địa chỉ, giờ mở cửa hoặc thông tin ngân hàng giả trong prototype.</p></div></section>
      </div>
    </div>
  )
}

function MetricCard({
  title, value, caption, change, positive, icon: Icon,
}: {
  title: string
  value: string
  caption: string
  change?: string
  positive?: boolean
  icon: typeof CreditCard
}) {
  return (
    <article className="metric-card">
      <div className="metric-top"><span>{title}</span><i><Icon size={17} /></i></div>
      <strong className="metric-value">{value}</strong>
      <div className="metric-bottom"><span>{caption}</span>{change && <b className={positive ? 'trend-positive' : 'trend-negative'}>{positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{change}</b>}</div>
    </article>
  )
}

export function AdminMenuPage() {
  const { menu, categories, saveMenu, user } = useApp()
  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [editing, setEditing] = useState<MenuItem | null>(null)
  const [creating, setCreating] = useState(false)
  const canEdit = user?.role === 'ADMIN'
  const filtered = menu.filter((item) => {
    const matchesText = `${item.name} ${item.code}`.toLocaleLowerCase('vi').includes(query.toLocaleLowerCase('vi'))
    const matchesCategory = categoryFilter === 'all' || item.categoryId === categoryFilter
    const matchesStatus = statusFilter === 'all' || (statusFilter === 'visible' ? item.visible : !item.visible)
    return matchesText && matchesCategory && matchesStatus
  })

  const saveItem = (next: MenuItem) => {
    const updated = menu.some((item) => item.code === next.code)
      ? menu.map((item) => item.code === next.code ? next : item)
      : [next, ...menu]
    saveMenu(updated)
    setEditing(null)
    setCreating(false)
  }

  const toggle = (code: string, field: 'visible' | 'available') => {
    saveMenu(menu.map((item) => item.code === code ? { ...item, [field]: !item[field] } : item))
  }

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div><span className="eyebrow">DỮ LIỆU MENU · MOCK CRUD</span><h1>Quản lý món ăn</h1><p>{menu.length} món trong dữ liệu trình duyệt · 38 món seed theo SRS v1.0</p></div>
        <button className="button button-dark" disabled={!canEdit} onClick={() => setCreating(true)}><Plus size={16} /> Thêm món demo</button>
      </div>
      <div className="admin-demo-banner">Thao tác thêm/sửa/ẩn chỉ thay đổi dữ liệu demo trong trình duyệt. Không xóa vật lý món seed; không tạo dữ liệu thật.</div>
      <section className="admin-card data-table-card">
        <div className="table-toolbar">
          <label className="table-search"><Search size={16} /><input placeholder="Tìm tên món hoặc mã..." value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <label className="table-filter"><Filter size={15} /><select aria-label="Lọc danh mục" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}><option value="all">Tất cả danh mục</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
          <label className="table-filter"><select aria-label="Lọc trạng thái hiển thị" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="all">Mọi trạng thái</option><option value="visible">Đang hiển thị</option><option value="hidden">Đang ẩn</option></select></label>
          <span className="table-count">{filtered.length} kết quả</span>
        </div>
        {filtered.length ? (
          <div className="responsive-table-wrap">
            <table className="admin-table">
              <thead><tr><th>MÓN ĂN</th><th>MÃ</th><th>DANH MỤC</th><th>GIÁ DEMO</th><th>HIỂN THỊ</th><th>TRẠNG THÁI</th><th></th></tr></thead>
              <tbody>{filtered.map((item) => (
                <tr key={item.code}>
                  <td><div className="table-dish"><img src={item.imageUrl} alt="" onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} /><span><strong>{item.name}</strong><small>{item.unit ? `Đơn vị: ${item.unit}` : 'Đơn vị chưa xác nhận'}</small></span></div></td>
                  <td><code>{item.code}</code></td>
                  <td>{categories.find((category) => category.id === item.categoryId)?.name ?? 'Danh mục demo'}</td>
                  <td className="table-price">{formatMoney(item.price)}</td>
                  <td><span className={`table-status ${item.visible ? 'is-on' : 'is-off'}`}><i />{item.visible ? 'Đang hiện' : 'Đang ẩn'}</span></td>
                  <td><span className={`table-status ${item.available ? 'is-on' : 'is-off'}`}><i />{item.available ? 'Đang bán' : 'Tạm hết'}</span></td>
                  <td><div className="table-actions">
                    <button className="icon-button table-action" title="Sửa món demo" disabled={!canEdit} onClick={() => setEditing(item)}><Edit3 size={15} /></button>
                    <button className="icon-button table-action" title={item.visible ? 'Ẩn món demo' : 'Hiện món demo'} disabled={!canEdit} onClick={() => toggle(item.code, 'visible')}>{item.visible ? <EyeOff size={15} /> : <Eye size={15} />}</button>
                    <button className="icon-button table-action" title={item.available ? 'Đánh dấu tạm hết' : 'Đánh dấu đang bán'} disabled={!canEdit} onClick={() => toggle(item.code, 'available')}><MoreHorizontal size={16} /></button>
                  </div></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <EmptyState title="Không có món phù hợp" description="Điều chỉnh cụm tìm kiếm hoặc bộ lọc." />}
      </section>
      {!canEdit && <p className="permission-note">STAFF chỉ xem được danh sách; thao tác quản lý món demo dành cho ADMIN demo.</p>}
      <MenuItemModal
        key={editing?.code ?? (creating ? 'new-item' : 'closed')}
        open={creating || Boolean(editing)}
        initial={editing}
        categories={categories}
        onClose={() => { setCreating(false); setEditing(null) }}
        onSave={saveItem}
      />
    </div>
  )
}

function MenuItemModal({
  open, initial, categories, onClose, onSave,
}: {
  open: boolean
  initial: MenuItem | null
  categories: Category[]
  onClose: () => void
  onSave: (item: MenuItem) => void
}) {
  const { showToast } = useApp()
  const [name, setName] = useState(initial?.name ?? '')
  const [categoryId, setCategoryId] = useState(initial?.categoryId ?? categories[0]?.id ?? '')
  const [price, setPrice] = useState(initial ? String(initial.price) : '')
  const [available, setAvailable] = useState(initial?.available ?? true)
  const [visible, setVisible] = useState(initial?.visible ?? true)
  const [error, setError] = useState('')
  const currentCode = initial?.code

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const amount = Number(price)
    if (name.trim().length < 2) return setError('Tên món cần ít nhất 2 ký tự.')
    if (!categoryId) return setError('Chọn một danh mục demo.')
    if (!Number.isInteger(amount) || amount < 0) return setError('Giá cần là số nguyên không âm theo VND.')
    const code = currentCode ?? `DEMO-${Date.now().toString().slice(-6)}`
    onSave({
      code,
      name: name.trim(),
      categoryId,
      price: amount,
      imageUrl: initial?.imageUrl ?? getCategoryImage(categoryId),
      unit: initial?.unit,
      available,
      visible,
      demoOnly: initial?.demoOnly ?? true,
    })
    showToast('Thay đổi chỉ lưu trong dữ liệu demo của trình duyệt.', 'info')
  }

  return (
    <Modal open={open} title={initial ? 'Chỉnh sửa món demo' : 'Thêm món demo'} onClose={onClose}>
      <form className="modal-form" onSubmit={submit}>
        <div className="admin-demo-banner">Mã mới được gắn tiền tố DEMO-, không phải mã món chính thức.</div>
        <label className="form-field"><span>Tên món</span><input value={name} onChange={(event) => { setName(event.target.value); setError('') }} placeholder="Tên món minh họa" /></label>
        <label className="form-field"><span>Danh mục</span><select value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
        <label className="form-field"><span>Giá demo (VND)</span><input type="number" min="0" step="1" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="0" /></label>
        {initial && <div className="modal-checks"><label><input type="checkbox" checked={visible} onChange={(event) => setVisible(event.target.checked)} /> Hiển thị trong menu demo</label><label><input type="checkbox" checked={available} onChange={(event) => setAvailable(event.target.checked)} /> Đang kinh doanh demo</label></div>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="modal-actions"><button type="button" className="button button-outline" onClick={onClose}>Hủy</button><button type="submit" className="button button-dark">Lưu demo</button></div>
      </form>
    </Modal>
  )
}

export function AdminCategoriesPage() {
  const { categories, menu, saveCategories, user } = useApp()
  const [editing, setEditing] = useState<Category | null>(null)
  const [creating, setCreating] = useState(false)
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const canEdit = user?.role === 'ADMIN'

  const openEdit = (category: Category) => { setEditing(category); setName(category.name); setError('') }
  const openCreate = () => { setEditing(null); setName(''); setError(''); setCreating(true) }
  const close = () => { setEditing(null); setCreating(false); setError('') }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (name.trim().length < 2) return setError('Tên danh mục cần ít nhất 2 ký tự.')
    if (categories.some((category) => category.name.toLocaleLowerCase('vi') === name.trim().toLocaleLowerCase('vi') && category.id !== editing?.id)) {
      return setError('Tên danh mục đã tồn tại trong dữ liệu demo.')
    }
    const updated = editing
      ? categories.map((category) => category.id === editing.id ? { ...category, name: name.trim() } : category)
      : [...categories, { id: `demo-category-${Date.now()}`, name: name.trim(), demoOnly: true }]
    saveCategories(updated)
    close()
  }

  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><span className="eyebrow">DANH MỤC · MOCK CRUD</span><h1>Danh mục thực đơn</h1><p>{categories.length} nhóm món trong dữ liệu demo.</p></div><button className="button button-dark" disabled={!canEdit} onClick={openCreate}><Plus size={16} /> Thêm danh mục demo</button></div>
      <div className="decision-banner"><CircleAlert size={17} /><span><strong>Ẩn/hiện danh mục chưa được triển khai.</strong> Phạm vi này còn chờ chủ dự án xác nhận; prototype không có toggle category.</span></div>
      <section className="category-admin-grid">
        {categories.map((category, index) => {
          const count = menu.filter((item) => item.categoryId === category.id).length
          return (
            <article key={category.id} className="category-admin-card">
              <div className="category-admin-image"><img src={getCategoryImage(category.id)} alt="" /><span>{String(index + 1).padStart(2, '0')}</span></div>
              <div className="category-admin-info"><div><h2>{category.name}</h2><p>{count} món · Dữ liệu demo</p></div><button className="icon-button table-action" aria-label={`Sửa ${category.name}`} disabled={!canEdit} onClick={() => openEdit(category)}><Edit3 size={16} /></button></div>
            </article>
          )
        })}
      </section>
      {!canEdit && <p className="permission-note">STAFF chỉ xem được danh mục; thao tác demo dành cho ADMIN demo.</p>}
      <Modal open={creating || Boolean(editing)} title={editing ? 'Sửa danh mục demo' : 'Thêm danh mục demo'} onClose={close}>
        <form className="modal-form" onSubmit={submit}>
          <div className="admin-demo-banner">Chỉ thay đổi trình duyệt prototype; chưa phải baseline menu được duyệt.</div>
          <label className="form-field"><span>Tên danh mục</span><input value={name} onChange={(event) => { setName(event.target.value); setError('') }} placeholder="Tên danh mục demo" /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="modal-actions"><button type="button" className="button button-outline" onClick={close}>Hủy</button><button className="button button-dark">Lưu demo</button></div>
        </form>
      </Modal>
    </div>
  )
}

export function AdminOrdersPage() {
  const { orders, user, transitionOrder, confirmPayment } = useApp()
  const [statusFilter, setStatusFilter] = useState('all')
  const [selected, setSelected] = useState<DemoOrder | null>(null)
  const [cancelOrder, setCancelOrder] = useState<DemoOrder | null>(null)
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')
  const filtered = statusFilter === 'all' ? orders : orders.filter((order) => order.status === statusFilter)
  const actor = user?.name ?? 'STAFF demo'

  const advance = (order: DemoOrder) => {
    const next = orderNext[order.status]
    if (next) transitionOrder(order.id, next)
  }
  const requestCancel = (order: DemoOrder) => { setCancelOrder(order); setReason(''); setError('') }
  const submitCancel = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!cancelOrder) return
    if (cancelOrder.status !== 'PENDING' && !reason.trim()) return setError('Vui lòng nhập lý do hủy đơn đang xử lý.')
    transitionOrder(cancelOrder.id, 'CANCELLED', reason)
    setCancelOrder(null)
  }

  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><span className="eyebrow">ĐIỀU PHỐI VẬN HÀNH · DEMO</span><h1>Đơn hàng</h1><p>Trạng thái và lịch sử chỉ được lưu trong trình duyệt.</p></div><span className="date-chip"><ClipboardList size={15} /> {orders.length} đơn demo</span></div>
      <section className="admin-card data-table-card">
        <div className="table-toolbar">
          <label className="table-filter"><Filter size={15} /><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Lọc trạng thái đơn"><option value="all">Tất cả trạng thái</option>{Object.entries(orderStatusLabel).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
          <span className="table-count">{filtered.length} kết quả</span>
        </div>
        <OrderTable
          orders={filtered}
          onSelect={setSelected}
          onAdvance={advance}
          onCancel={requestCancel}
          onPay={(order) => confirmPayment(order.id)}
        />
      </section>
      <p className="permission-note">STAFF/ADMIN demo mô phỏng cập nhật trạng thái và xác nhận thủ công; không có thông báo/thu tiền thật.</p>
      <Modal open={Boolean(selected)} title={`Chi tiết đơn ${selected?.id ?? ''}`} onClose={() => setSelected(null)} size="wide">
        {selected && <OrderDetails order={orders.find((order) => order.id === selected.id) ?? selected} />}
      </Modal>
      <Modal open={Boolean(cancelOrder)} title="Hủy đơn demo" onClose={() => setCancelOrder(null)}>
        <form className="modal-form" onSubmit={submitCancel}>
          <p className="modal-copy">Đơn {cancelOrder?.id}. Đơn PENDING không bắt buộc lý do; các trạng thái đang xử lý cần lý do.</p>
          <label className="form-field"><span>Lý do hủy {cancelOrder?.status !== 'PENDING' && <i className="required">*</i>}</span><textarea rows={3} value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Nhập lý do cho thao tác demo" /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="modal-actions"><button type="button" className="button button-outline" onClick={() => setCancelOrder(null)}>Quay lại</button><button className="button button-dark">Xác nhận hủy demo</button></div>
        </form>
      </Modal>
      <span className="visually-hidden">{actor}</span>
    </div>
  )
}

function OrderTable({
  orders, compact = false, onSelect, onAdvance, onCancel, onPay,
}: {
  orders: DemoOrder[]
  compact?: boolean
  onSelect?: (order: DemoOrder) => void
  onAdvance?: (order: DemoOrder) => void
  onCancel?: (order: DemoOrder) => void
  onPay?: (order: DemoOrder) => void
}) {
  if (!orders.length) return <EmptyState title="Chưa có đơn hàng" description="Các đơn demo mới sẽ hiển thị tại đây." />
  return (
    <div className="responsive-table-wrap">
      <table className="admin-table order-table">
        <thead><tr><th>MÃ ĐƠN</th><th>KHÁCH HÀNG</th><th>THỜI GIAN</th><th>HÌNH THỨC</th><th>TỔNG DEMO</th><th>TRẠNG THÁI</th>{!compact && <th>THAO TÁC</th>}</tr></thead>
        <tbody>{orders.map((order) => {
          const total = order.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
          return (
            <tr key={order.id}>
              <td>{onSelect ? <button className="table-link" onClick={() => onSelect(order)}>{order.id}</button> : <strong>{order.id}</strong>}<small className="table-subtext">{order.demoOnly ? 'Đơn demo' : 'Prototype'}</small></td>
              <td><strong>{order.customerName}</strong></td>
              <td>{formatDateTime(order.createdAt)}</td>
              <td>{order.type === 'DINE_IN' ? `Dine-in · ${order.tableCode ?? '—'}` : 'Takeaway'}</td>
              <td className="table-price">{formatMoney(total)}</td>
              <td><span className={statusClass(order.status)}>{orderStatusLabel[order.status]}</span><small className={`table-subtext payment-text ${order.paymentStatus === 'PAID' ? 'paid-text' : ''}`}>{paymentStatusLabel[order.paymentStatus]}</small></td>
              {!compact && <td><div className="table-actions table-order-actions">
                {orderNext[order.status] && <button className="table-mini-button" onClick={() => onAdvance?.(order)}>{orderNext[order.status] === 'CONFIRMED' ? 'Xác nhận' : orderStatusLabel[orderNext[order.status]!]}</button>}
                {!['CANCELLED', 'COMPLETED'].includes(order.status) && <button className="icon-button table-action danger-action" title="Hủy đơn demo" onClick={() => onCancel?.(order)}><X size={15} /></button>}
                {order.paymentStatus === 'UNPAID' && <button className="icon-button table-action" title="Xác nhận thanh toán demo" onClick={() => onPay?.(order)}><Check size={15} /></button>}
                <button className="icon-button table-action" title="Xem chi tiết" onClick={() => onSelect?.(order)}><ArrowUpRight size={15} /></button>
              </div></td>}
            </tr>
          )
        })}</tbody>
      </table>
    </div>
  )
}

function OrderDetails({ order }: { order: DemoOrder }) {
  return (
    <div className="order-detail-modal">
      <div className="order-detail-summary">
        <div><span className="eyebrow">KHÁCH HÀNG</span><strong>{order.customerName}</strong><small>{order.customerPhone ?? 'Không có số điện thoại trong đơn demo'}</small></div>
        <div><span className="eyebrow">TRẠNG THÁI</span><span className={statusClass(order.status)}>{orderStatusLabel[order.status]}</span><small>{formatDateTime(order.createdAt)}</small></div>
      </div>
      <div className="order-detail-lines">
        {order.items.map((item) => <div key={item.dishCode}><span>{item.quantity} × {item.name} <small>{item.dishCode}</small></span><strong>{formatMoney(item.unitPrice * item.quantity)}</strong></div>)}
      </div>
      <div className="summary-total"><span>Tổng demo</span><strong>{formatMoney(order.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0))}</strong></div>
      <div className="order-detail-meta"><span>Thanh toán: {order.paymentMethod === 'CASH' ? 'Tiền mặt' : 'Chuyển khoản'} · {paymentStatusLabel[order.paymentStatus]}</span>{order.tableCode && <span>Mã bàn minh họa: {order.tableCode}</span>}{order.pickupAt && <span>Nhận dự kiến: {formatDateTime(order.pickupAt)}</span>}{order.note && <span>Ghi chú: {order.note}</span>}</div>
      <h3 className="history-title">Lịch sử trạng thái · demo</h3>
      <div className="order-timeline">{order.history.map((entry, index) => <div className="timeline-row" key={`${entry.at}-${index}`}><i /><span><strong>{orderStatusLabel[entry.status]}</strong><small>{entry.actor} · {formatDateTime(entry.at)}{entry.note ? ` · ${entry.note}` : ''}</small></span></div>)}</div>
    </div>
  )
}

export function AdminCustomersPage() {
  const { orders, user } = useApp()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<(typeof seedCustomers)[number] | null>(null)
  if (user?.role !== 'ADMIN') return <AccessMessage />
  const filtered = seedCustomers.filter((customer) => `${customer.name} ${customer.email} ${customer.phone}`.toLocaleLowerCase('vi').includes(query.toLocaleLowerCase('vi')))
  const customerOrders = selected ? orders.filter((order) => order.customerId === selected.id) : []

  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><span className="eyebrow">TÀI KHOẢN MẪU · DEMO ONLY</span><h1>Khách hàng</h1><p>Danh sách hư cấu dùng để xem bố cục, không phải dữ liệu người dùng.</p></div><span className="date-chip"><Users size={15} /> {seedCustomers.length} khách demo</span></div>
      <section className="admin-card data-table-card">
        <div className="table-toolbar"><label className="table-search"><Search size={16} /><input placeholder="Tìm tên, email hoặc số điện thoại..." value={query} onChange={(event) => setQuery(event.target.value)} /></label><span className="table-count">{filtered.length} kết quả</span></div>
        <div className="responsive-table-wrap"><table className="admin-table"><thead><tr><th>KHÁCH HÀNG</th><th>EMAIL DEMO</th><th>ĐIỆN THOẠI DEMO</th><th>ĐƠN MẪU</th><th></th></tr></thead><tbody>
          {filtered.map((customer) => <tr key={customer.id}><td><div className="customer-table-name"><span>{customer.name.slice(0, 1)}</span><strong>{customer.name}</strong></div></td><td>{customer.email}</td><td>{customer.phone}</td><td>{customer.orderCount}</td><td><button className="table-mini-button" onClick={() => setSelected(customer)}>Xem hồ sơ</button></td></tr>)}
        </tbody></table></div>
      </section>
      <Modal open={Boolean(selected)} title="Hồ sơ khách hàng demo" onClose={() => setSelected(null)}>
        {selected && <div className="customer-modal"><div className="customer-profile-hero"><span>{selected.name.slice(0, 1)}</span><div><h3>{selected.name}</h3><small>{selected.email}</small><small>{selected.phone}</small></div></div><div className="summary-divider" /><h3>Đơn trong prototype</h3>{customerOrders.length ? customerOrders.map((order) => <div className="customer-order-modal-row" key={order.id}><span>{order.id} · {orderStatusLabel[order.status]}</span><strong>{formatDateTime(order.createdAt)}</strong></div>) : <p className="muted-copy">Chưa có đơn nào trong trình duyệt này.</p>}</div>}
      </Modal>
    </div>
  )
}

export function AdminIngredientsPage() {
  const { ingredients, menu, user, saveIngredients, showToast } = useApp()
  const [dishCode, setDishCode] = useState(menu[0]?.code ?? '')
  const [name, setName] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const canVerify = user?.role === 'ADMIN'
  const canEdit = user?.role === 'STAFF' || canVerify

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim()) return setError('Nhập tên thành phần để tiếp tục.')
    const updated: IngredientEntry[] = editingId
      ? ingredients.map((entry) => entry.id === editingId ? { ...entry, name: name.trim(), dishCode, enteredBy: user?.name ?? 'STAFF demo', verifiedBy: undefined, verifiedAt: undefined } : entry)
      : [...ingredients, { id: `ingredient-${Date.now()}`, dishCode, name: name.trim(), enteredBy: user?.name ?? 'STAFF demo' }]
    saveIngredients(updated)
    setName('')
    setEditingId(null)
    setError('')
  }

  const verify = (entry: IngredientEntry) => {
    if (!canVerify || !user) return
    saveIngredients(ingredients.map((item) => item.id === entry.id ? { ...item, verifiedBy: user.name, verifiedAt: new Date().toISOString() } : item))
    showToast('Đã xác minh mục demo; dữ liệu này không phải thông tin nhà hàng.', 'info')
  }

  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><span className="eyebrow">THÀNH PHẦN MÓN · MOCK WORKFLOW</span><h1>Nguyên liệu & xác minh</h1><p>Chưa có dữ liệu nguyên liệu nhà hàng được nạp vào prototype.</p></div><span className="date-chip"><ShieldCheck size={15} /> Quy trình demo</span></div>
      <div className="decision-banner"><CircleAlert size={17} /><span><strong>Không tạo dữ liệu dị ứng giả.</strong> Mục do người dùng nhập chỉ là dữ liệu demo; AI demo không sử dụng để kết luận món an toàn.</span></div>
      <div className="ingredient-layout">
        <section className="admin-card ingredient-entry-card">
          <span className="eyebrow">STAFF NHẬP / CẬP NHẬT</span>
          <h2>{editingId ? 'Cập nhật thành phần demo' : 'Thêm thành phần demo'}</h2>
          <form onSubmit={submit} className="ingredient-form">
            <label className="form-field"><span>Món ăn</span><select value={dishCode} onChange={(event) => setDishCode(event.target.value)}>{menu.map((item) => <option value={item.code} key={item.code}>{item.code} · {item.name}</option>)}</select></label>
            <label className="form-field"><span>Tên thành phần do người dùng nhập</span><input value={name} onChange={(event) => { setName(event.target.value); setError('') }} placeholder="Chưa có thành phần mẫu" /></label>
            {error && <p className="form-error">{error}</p>}
            <button type="submit" className="button button-dark" disabled={!canEdit}>{editingId ? 'Lưu cập nhật demo' : 'Thêm thành phần demo'}</button>
            {editingId && <button type="button" className="text-button" onClick={() => { setEditingId(null); setName('') }}>Hủy sửa</button>}
          </form>
          <p className="ingredient-policy">Chỉ ADMIN demo có thể bấm xác minh. Thay đổi nội dung sẽ xóa trạng thái xác minh trước đó.</p>
        </section>
        <section className="admin-card ingredient-list-card">
          <div className="admin-card-heading"><div><span className="eyebrow">DANH SÁCH ĐƯỢC NHẬP</span><h2>{ingredients.length} thành phần demo</h2></div><span className="demo-pill"><i /> LOCAL</span></div>
          {!ingredients.length ? (
            <EmptyState title="Chưa có thành phần được nhập" description="Không có nguyên liệu hoặc allergen nào được tự tạo trong dữ liệu ban đầu." />
          ) : ingredients.map((entry) => {
            const dish = menu.find((item) => item.code === entry.dishCode)
            return (
              <div className="ingredient-row" key={entry.id}>
                <span className={`verify-mark ${entry.verifiedAt ? 'verified' : ''}`}>{entry.verifiedAt ? <BadgeCheck size={18} /> : <CircleAlert size={18} />}</span>
                <span className="ingredient-row-copy"><strong>{entry.name}</strong><small>{dish?.name ?? entry.dishCode} · nhập bởi {entry.enteredBy}</small><small>{entry.verifiedAt ? `Xác minh demo: ${entry.verifiedBy} · ${formatDateTime(entry.verifiedAt)}` : 'Chưa xác minh'}</small></span>
                <div className="table-actions">
                  <button className="table-mini-button" disabled={!canEdit} onClick={() => { setEditingId(entry.id); setDishCode(entry.dishCode); setName(entry.name) }}>Sửa</button>
                  {canVerify && !entry.verifiedAt && <button className="table-mini-button" onClick={() => verify(entry)}>Xác minh demo</button>}
                </div>
              </div>
            )
          })}
        </section>
      </div>
    </div>
  )
}

export function AdminPaymentsPage() {
  const { orders, user, confirmPayment } = useApp()
  const payments = paymentService.list()
  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><span className="eyebrow">THANH TOÁN · GIAO DIỆN MÔ PHỎNG</span><h1>Theo dõi thanh toán</h1><p>{payments.length} bản ghi liên quan đến đơn demo.</p></div><span className="date-chip"><CreditCard size={15} /> Không có giao dịch thật</span></div>
      <div className="decision-banner"><CircleAlert size={17} /><span><strong>CP-04 chưa được phê duyệt.</strong> Không có bank/QR, API thanh toán, tự đối soát hoặc refund workflow trong prototype.</span></div>
      <section className="admin-card data-table-card">
        {!orders.length ? <EmptyState title="Chưa có bản ghi" description="Tạo đơn demo để xem luồng thanh toán mẫu." /> : (
          <div className="responsive-table-wrap"><table className="admin-table"><thead><tr><th>ĐƠN DEMO</th><th>KHÁCH HÀNG</th><th>PHƯƠNG THỨC</th><th>TỔNG</th><th>TRẠNG THÁI</th><th>NGƯỜI / THỜI GIAN XÁC NHẬN</th><th></th></tr></thead><tbody>
            {payments.map((order) => <tr key={order.id}>
              <td><strong>{order.id}</strong></td><td>{order.customerName}</td>
              <td>{order.paymentMethod === 'CASH' ? 'Tiền mặt (demo)' : 'Chuyển khoản (demo)'}</td>
              <td className="table-price">{formatMoney(order.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0))}</td>
              <td><span className={`table-status ${order.paymentStatus === 'PAID' ? 'is-on' : 'is-off'}`}><i />{paymentStatusLabel[order.paymentStatus]}</span></td>
              <td>{order.paymentConfirmedBy ? <><strong>{order.paymentConfirmedBy}</strong><small className="table-subtext">{order.paymentConfirmedAt ? formatDateTime(order.paymentConfirmedAt) : 'Thời gian demo'}</small></> : '—'}</td>
              <td>{order.paymentStatus === 'UNPAID' && <button className="table-mini-button" disabled={!user || user.role === 'CUSTOMER'} onClick={() => confirmPayment(order.id)}>Xác nhận demo</button>}</td>
            </tr>)}
          </tbody></table></div>
        )}
      </section>
      <p className="permission-note">Xác nhận là thao tác UI demo; không kiểm tra tiền thật và không tạo refund.</p>
    </div>
  )
}

function AccessMessage() {
  return <div className="admin-page"><div className="permission-card"><ShieldCheck size={28} /><h1>Chỉ ADMIN demo</h1><p>Màn hình này chỉ dành cho vai trò ADMIN trong trải nghiệm prototype.</p><Link className="button button-outline" to="/admin">Về tổng quan</Link></div></div>
}
