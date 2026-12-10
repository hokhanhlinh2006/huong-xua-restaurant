import { ArrowLeft, ArrowRight, Check, Clock3, MapPin, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { EmptyState, DemoNotice } from '../components/Overlays'
import { useApp } from '../context/useApp'
import { cartService } from '../services/cartService'
import type { OrderType, PaymentMethod } from '../types'
import {
  formatDateTime,
  formatMoney,
  getVietnamLocalInputValue,
  localDateTimeToVietnamIso,
  validateVietnameseMobile,
} from '../utils/format'

export function CartPage() {
  const { cart, menu, categories, setCartQuantity, removeFromCart, user } = useApp()
  const navigate = useNavigate()
  const rows = cart.map((line) => ({
    line,
    item: menu.find((dish) => dish.code === line.dishCode),
  }))
  const total = cartService.total(cart, menu)
  const unavailable = rows.some(({ item }) => !item || !item.visible || !item.available)

  if (!cart.length) {
    return (
      <div className="page-wrap cart-page">
        <div className="page-title-block">
          <span className="eyebrow">GIỎ HÀNG CỦA BẠN</span>
          <h1>Một chút thân quen?</h1>
        </div>
        <EmptyState
          title="Giỏ hàng đang trống"
          description="Hãy dạo quanh thực đơn và chọn món cho bữa ăn của bạn."
          action={<Link className="button button-dark" to="/menu">Khám phá thực đơn <ArrowRight size={16} /></Link>}
        />
      </div>
    )
  }

  return (
    <div className="page-wrap cart-page">
      <div className="page-title-block">
        <span className="eyebrow">GIỎ HÀNG CỦA BẠN</span>
        <h1>Đã chọn <em>cho bữa ăn.</em></h1>
        <p>{cart.reduce((sum, item) => sum + item.quantity, 0)} món · Được lưu trên trình duyệt này</p>
      </div>
      <div className="cart-layout">
        <div className="cart-items">
          <div className="cart-list-heading"><span>MÓN ĂN</span><span>TẠM TÍNH</span></div>
          {rows.map(({ line, item }) => {
            const category = categories.find((entry) => entry.id === item?.categoryId)
            return (
              <article className={`cart-row ${!item?.available ? 'cart-row-unavailable' : ''}`} key={line.dishCode}>
                <div className="cart-item-visual">
                  {item ? <img src={item.imageUrl} alt="" onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} /> : <ShoppingBag size={21} />}
                </div>
                <div className="cart-item-info">
                  <span className="eyebrow">{category?.name ?? 'Món không còn trong menu'} · {line.dishCode}</span>
                  <Link to={`/menu/${line.dishCode}`} className="cart-item-name">{item?.name ?? 'Món cần được kiểm tra'}</Link>
                  <span className="cart-unit-price">{item ? formatMoney(item.price) : 'Giá chưa có'}</span>
                  {(!item?.available || !item?.visible) && <span className="inline-warning">Món hiện không thể đặt. Hãy xóa khỏi giỏ để tiếp tục.</span>}
                </div>
                <div className="cart-row-actions">
                  <div className="quantity-stepper compact-stepper">
                    <button aria-label={`Giảm ${item?.name ?? 'món'}`} disabled={line.quantity <= 1} onClick={() => setCartQuantity(line.dishCode, line.quantity - 1)}><Minus size={13} /></button>
                    <span>{line.quantity}</span>
                    <button aria-label={`Tăng ${item?.name ?? 'món'}`} onClick={() => setCartQuantity(line.dishCode, line.quantity + 1)}><Plus size={13} /></button>
                  </div>
                  <strong className="cart-line-total">{item ? formatMoney(item.price * line.quantity) : '—'}</strong>
                  <button className="remove-line" aria-label={`Xóa ${item?.name ?? 'món'}`} onClick={() => removeFromCart(line.dishCode)}><Trash2 size={15} /> <span>Xóa</span></button>
                </div>
              </article>
            )
          })}
          <Link className="back-link continue-shopping" to="/menu"><ArrowLeft size={15} /> Tiếp tục chọn món</Link>
        </div>
        <aside className="order-summary">
          <span className="eyebrow">TÓM TẮT ĐƠN</span>
          <h2>Chi tiết tạm tính</h2>
          <div className="summary-line"><span>Tạm tính</span><strong>{formatMoney(total)}</strong></div>
          <div className="summary-line"><span>Phí dịch vụ</span><span>Chưa áp dụng</span></div>
          <div className="summary-divider" />
          <div className="summary-total"><span>Tổng tạm tính</span><strong>{formatMoney(total)}</strong></div>
          <p className="summary-caption">Giá demo; tổng tiền sẽ được xác nhận trong prototype. Chưa kết nối Backend.</p>
          {unavailable && <p className="form-error">Có món không khả dụng. Vui lòng kiểm tra giỏ.</p>}
          <button
            type="button"
            className="button button-dark full-button"
            disabled={unavailable}
            onClick={() => navigate(user ? '/checkout' : '/login', { state: { from: '/checkout' } })}
          >
            {user ? 'Tiếp tục đặt món' : 'Đăng nhập để đặt món'} <ArrowRight size={16} />
          </button>
          {!user && <p className="login-hint">Bạn có thể chuẩn bị giỏ khi chưa đăng nhập. Đăng nhập trước khi xác nhận đơn.</p>}
          <div className="summary-secure"><Check size={14} /> Không có giao dịch thật trong prototype</div>
        </aside>
      </div>
    </div>
  )
}

export function CheckoutPage() {
  const { cart, menu, user, createOrder, clearCart } = useApp()
  const navigate = useNavigate()
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [type, setType] = useState<OrderType>('DINE_IN')
  const [tableCode, setTableCode] = useState('')
  const [recipient, setRecipient] = useState('')
  const [phone, setPhone] = useState('')
  const [pickup, setPickup] = useState(() => getVietnamLocalInputValue(new Date(Date.now() + 60 * 60 * 1000)))
  const [note, setNote] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('CASH')
  const [error, setError] = useState('')
  const lines = useMemo(() => cart.map((line) => {
    const item = menu.find((dish) => dish.code === line.dishCode)
    return item ? { dishCode: item.code, name: item.name, unitPrice: item.price, quantity: line.quantity } : null
  }), [cart, menu]).filter((item) => item !== null)
  const total = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0)

  if (!user || user.role !== 'CUSTOMER') return <Navigate to="/login" replace state={{ from: '/checkout' }} />
  if (!cart.length && !orderPlaced) return <Navigate to="/cart" replace />

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    if (!lines.length || lines.length !== cart.length) {
      setError('Có món không còn trong menu demo. Hãy kiểm tra lại giỏ hàng.')
      return
    }
    if (cart.some((line) => {
      const item = menu.find((dish) => dish.code === line.dishCode)
      return !item || !item.visible || !item.available
    })) {
      setError('Có món đang ẩn hoặc tạm hết trong menu demo. Hãy cập nhật giỏ trước khi tiếp tục.')
      return
    }
    if (type === 'DINE_IN' && !tableCode) {
      setError('Vui lòng chọn một mã bàn minh họa.')
      return
    }
    if (type === 'TAKEAWAY') {
      if (!recipient.trim()) return setError('Vui lòng nhập tên người nhận.')
      if (!validateVietnameseMobile(phone)) return setError('Số điện thoại cần có 10 chữ số và đầu số di động Việt Nam hợp lệ.')
      const pickupAt = localDateTimeToVietnamIso(pickup)
      if (!pickupAt || new Date(pickupAt).getTime() <= Date.now()) {
        return setError('Thời gian nhận món phải ở tương lai theo múi giờ Việt Nam.')
      }
    }

    try {
      const order = createOrder({
        customerId: user.id,
        customerName: user.name,
        customerPhone: type === 'TAKEAWAY' ? phone.replace(/[\s-]/g, '') : undefined,
        type,
        tableCode: type === 'DINE_IN' ? tableCode : undefined,
        pickupAt: type === 'TAKEAWAY' ? localDateTimeToVietnamIso(pickup) ?? undefined : undefined,
        note: note.trim() || undefined,
        paymentMethod,
        paymentConfirmedBy: undefined,
        paymentConfirmedAt: undefined,
        items: lines,
        demoOnly: true,
      })
      setOrderPlaced(true)
      clearCart()
      navigate(`/orders/success/${encodeURIComponent(order.id)}`)
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Không thể tạo đơn demo.')
    }
  }

  return (
    <div className="page-wrap checkout-page">
      <Link to="/cart" className="back-link"><ArrowLeft size={16} /> Quay lại giỏ hàng</Link>
      <div className="page-title-block checkout-title">
        <span className="eyebrow">THÔNG TIN ĐẶT MÓN</span>
        <h1>Hoàn tất <em>đơn demo.</em></h1>
      </div>
      <DemoNotice>
        Đơn chỉ được lưu trong trình duyệt. Mã bàn, lựa chọn thanh toán và thao tác bên dưới đều là dữ liệu mô phỏng; CP-04 về thanh toán vẫn chờ phê duyệt.
      </DemoNotice>
      <form className="checkout-layout" onSubmit={submit}>
        <div className="checkout-form">
          <section className="checkout-card">
            <div className="checkout-section-heading"><span className="step-number">01</span><div><h2>Hình thức nhận món</h2><p>Chọn cách bạn muốn dùng bữa.</p></div></div>
            <div className="order-type-options">
              <button type="button" className={type === 'DINE_IN' ? 'order-type-card active' : 'order-type-card'} onClick={() => setType('DINE_IN')}>
                <MapPin size={20} /><strong>Dùng tại nhà hàng</strong><small>Dine-in · Chọn bàn demo</small>
              </button>
              <button type="button" className={type === 'TAKEAWAY' ? 'order-type-card active' : 'order-type-card'} onClick={() => setType('TAKEAWAY')}>
                <ShoppingBag size={20} /><strong>Mang đi</strong><small>Takeaway · Nhập thông tin nhận</small>
              </button>
            </div>
            {type === 'DINE_IN' ? (
              <div className="form-field">
                <label htmlFor="table">Mã bàn <span className="required">*</span></label>
                <select id="table" value={tableCode} onChange={(event) => setTableCode(event.target.value)} required>
                  <option value="">Chọn bàn minh họa</option>
                  <option value="B01">B01 · Bàn demo 01</option>
                  <option value="B02">B02 · Bàn demo 02</option>
                  <option value="B03">B03 · Bàn demo 03</option>
                </select>
                <small className="field-note">Các mã bàn trên chỉ để thử giao diện, không phải danh sách bàn thật.</small>
              </div>
            ) : (
              <div className="takeaway-fields">
                <div className="form-field">
                  <label htmlFor="recipient">Tên người nhận <span className="required">*</span></label>
                  <input id="recipient" value={recipient} onChange={(event) => setRecipient(event.target.value)} placeholder="Tên người nhận món" autoComplete="name" />
                </div>
                <div className="form-field">
                  <label htmlFor="phone">Số điện thoại <span className="required">*</span></label>
                  <input id="phone" inputMode="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Ví dụ: 0912 345 678" autoComplete="tel" />
                  <small className="field-note">10 chữ số, đầu số 03, 05, 07, 08 hoặc 09.</small>
                </div>
                <div className="form-field">
                  <label htmlFor="pickup">Thời gian dự kiến nhận <span className="required">*</span></label>
                  <div className="input-with-icon"><Clock3 size={16} /><input id="pickup" type="datetime-local" value={pickup} onChange={(event) => setPickup(event.target.value)} /></div>
                  <small className="field-note">Giờ Việt Nam (Asia/Ho_Chi_Minh). Đây là thời gian dự kiến, không phải cam kết món sẵn sàng.</small>
                </div>
              </div>
            )}
            <div className="form-field">
              <label htmlFor="order-note">Ghi chú đơn hàng <span className="optional">(không bắt buộc)</span></label>
              <textarea id="order-note" rows={3} value={note} onChange={(event) => setNote(event.target.value)} placeholder="Ghi chú thêm cho đơn demo" />
            </div>
          </section>

          <section className="checkout-card">
            <div className="checkout-section-heading"><span className="step-number">02</span><div><h2>Phương thức thanh toán</h2><p>Chọn phương thức mô phỏng cho đơn hàng.</p></div></div>
            <div className="payment-options">
              <label className={paymentMethod === 'CASH' ? 'payment-option active' : 'payment-option'}>
                <input type="radio" name="payment" value="CASH" checked={paymentMethod === 'CASH'} onChange={() => setPaymentMethod('CASH')} />
                <span className="radio-dot" /><span><strong>Tiền mặt</strong><small>Thanh toán trực tiếp · mô phỏng</small></span><b>₫</b>
              </label>
              <label className={paymentMethod === 'BANK_TRANSFER' ? 'payment-option active' : 'payment-option'}>
                <input type="radio" name="payment" value="BANK_TRANSFER" checked={paymentMethod === 'BANK_TRANSFER'} onChange={() => setPaymentMethod('BANK_TRANSFER')} />
                <span className="radio-dot" /><span><strong>Chuyển khoản</strong><small>Chỉ lựa chọn demo · chưa cấu hình</small></span><b>↗</b>
              </label>
            </div>
            <div className="payment-disclaimer">Chưa có thông tin ngân hàng/QR chính thức. Prototype không thực hiện giao dịch và không tự xác nhận thanh toán.</div>
          </section>
          {error && <p className="form-error form-error-box" role="alert">{error}</p>}
          <button type="submit" className="button button-dark full-button checkout-submit">Tạo đơn demo <ArrowRight size={16} /></button>
        </div>

        <aside className="checkout-order-summary">
          <span className="eyebrow">ĐƠN CỦA BẠN</span>
          <h2>{lines.length} món trong giỏ</h2>
          <div className="checkout-summary-list">
            {lines.map((line) => <div className="checkout-summary-line" key={line.dishCode}><span>{line.quantity} × {line.name}</span><strong>{formatMoney(line.unitPrice * line.quantity)}</strong></div>)}
          </div>
          <div className="summary-divider" />
          <div className="summary-total"><span>Tổng tạm tính</span><strong>{formatMoney(total)}</strong></div>
          <p className="summary-caption">Giá demo theo menu hiện có. Chưa có phí dịch vụ hoặc phí giao hàng.</p>
        </aside>
      </form>
    </div>
  )
}

export function OrderSuccessPage() {
  const { orderId } = useParams()
  const { orders } = useApp()
  const order = orders.find((entry) => entry.id === orderId)

  if (!order) {
    return (
      <div className="page-wrap order-success-page">
        <EmptyState title="Không tìm thấy đơn demo" description="Đơn có thể đã được xóa khi đặt lại dữ liệu demo." action={<Link className="button button-dark" to="/menu">Quay lại thực đơn</Link>} />
      </div>
    )
  }

  return (
    <div className="page-wrap order-success-page">
      <div className="success-card">
        <span className="success-icon"><Check size={28} /></span>
        <span className="eyebrow">ĐÃ TẠO ĐƠN MÔ PHỎNG</span>
        <h1>Cảm ơn bạn,<br /><em>{order.customerName.split(' ')[0]}.</em></h1>
        <p>Đơn hàng đã được lưu trong trình duyệt này. Đây không phải đơn gửi đến nhà hàng.</p>
        <div className="success-order-code"><small>MÃ ĐƠN DEMO</small><strong>{order.id}</strong></div>
        <div className="success-order-details">
          <div><span>Hình thức</span><strong>{order.type === 'DINE_IN' ? `Dùng tại bàn ${order.tableCode}` : 'Mang đi'}</strong></div>
          {order.pickupAt && <div><span>Thời gian dự kiến</span><strong>{formatDateTime(order.pickupAt)}</strong></div>}
          <div><span>Thanh toán</span><strong>{order.paymentMethod === 'CASH' ? 'Tiền mặt (demo)' : 'Chuyển khoản (demo)'}</strong></div>
          <div><span>Trạng thái</span><strong>Chờ xác nhận · demo</strong></div>
        </div>
        <div className="success-actions">
          <Link className="button button-dark" to="/orders">Xem đơn demo</Link>
          <Link className="button button-outline" to="/menu">Tiếp tục khám phá</Link>
        </div>
        <p className="success-fineprint">Không có thanh toán hoặc thông báo nào được gửi đi.</p>
      </div>
    </div>
  )
}

export function CustomerOrdersPage() {
  const { user, orders } = useApp()
  if (!user || user.role !== 'CUSTOMER') return <Navigate to="/login" replace state={{ from: '/orders' }} />
  const ownOrders = orders.filter((order) => order.customerId === user.id)

  return (
    <div className="page-wrap customer-orders-page">
      <div className="page-title-block">
        <span className="eyebrow">LỊCH SỬ CỦA BẠN · DEMO</span>
        <h1>Đơn hàng <em>của tôi.</em></h1>
        <p>Đơn chỉ được lưu trong trình duyệt hiện tại.</p>
      </div>
      {ownOrders.length ? (
        <div className="customer-order-list">
          {ownOrders.map((order) => (
            <article key={order.id} className="customer-order-card">
              <div><span className="eyebrow">{order.id}</span><h2>{order.type === 'DINE_IN' ? `Dùng tại bàn ${order.tableCode}` : 'Mang đi'}</h2><p>{formatDateTime(order.createdAt)}</p></div>
              <div className="customer-order-items">{order.items.map((item) => <span key={item.dishCode}>{item.quantity} × {item.name}</span>)}</div>
              <div className="customer-order-status"><span className={`status-pill status-${order.status.toLowerCase()}`}>{order.status}</span><strong>{formatMoney(order.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0))}</strong></div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="Chưa có đơn hàng demo" description="Các đơn bạn tạo trong prototype sẽ xuất hiện tại đây." action={<Link className="button button-dark" to="/menu">Chọn món</Link>} />
      )}
    </div>
  )
}
