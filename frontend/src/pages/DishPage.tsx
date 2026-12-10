import { ArrowLeft, CircleHelp, Minus, Plus, ShieldAlert } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FoodImage } from '../components/Media'
import { DemoNotice } from '../components/Overlays'
import { useApp } from '../context/useApp'
import { formatMoney } from '../utils/format'

export function DishPage() {
  const { code } = useParams()
  const { menu, categories, addToCart } = useApp()
  const navigate = useNavigate()
  const item = menu.find((dish) => dish.code === code)
  const [quantity, setQuantity] = useState(1)

  if (!item || !item.visible) {
    return (
      <div className="page-wrap not-found">
        <span className="eyebrow">KHÔNG TÌM THẤY MÓN</span>
        <h1>Món này chưa có trong thực đơn.</h1>
        <Link className="button button-dark" to="/menu">Quay lại thực đơn</Link>
      </div>
    )
  }

  const category = categories.find((entry) => entry.id === item.categoryId)

  return (
    <div className="page-wrap dish-detail-page">
      <Link to="/menu" className="back-link"><ArrowLeft size={16} /> Trở lại thực đơn</Link>
      <div className="dish-detail-layout">
        <div className="dish-detail-visual">
          <FoodImage src={item.imageUrl} alt={`Ảnh minh họa ${item.name}`} className="dish-detail-image" />
          <span className="image-demo-label">ẢNH MINH HỌA · KHÔNG XÁC NHẬN MÓN</span>
        </div>
        <div className="dish-detail-copy">
          <span className="eyebrow">{category?.name} <i /> {item.code}</span>
          <h1>{item.name}</h1>
          <div className="detail-price">{formatMoney(item.price)}{item.unit && <small> / {item.unit}</small>}</div>
          <div className="detail-rule" />
          <p className="demo-description">
            Mô tả minh họa cho giao diện prototype. Nội dung này không thay thế mô tả chính thức từ nhà hàng.
          </p>
          <div className="detail-facts">
            <div><span>Đơn vị</span><strong>{item.unit ?? 'Chưa có dữ liệu xác nhận'}</strong></div>
            <div><span>Khẩu phần</span><strong>Chưa có dữ liệu xác nhận</strong></div>
            <div><span>Thành phần / dị ứng</span><strong>Chưa có dữ liệu đã xác minh</strong></div>
          </div>
          <DemoNotice tone="blue">
            Không suy đoán nguyên liệu hoặc mức độ an toàn dị ứng. Nếu cần tư vấn, vui lòng hỏi nhân viên nhà hàng.
          </DemoNotice>
          <div className="detail-order">
            <div className="quantity-stepper" aria-label="Số lượng">
              <button type="button" aria-label="Giảm số lượng" disabled={quantity <= 1} onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={15} /></button>
              <span>{quantity}</span>
              <button type="button" aria-label="Tăng số lượng" onClick={() => setQuantity((value) => value + 1)}><Plus size={15} /></button>
            </div>
            <button
              type="button"
              className="button button-dark detail-add"
              disabled={!item.available}
              onClick={() => { addToCart(item.code, quantity); navigate('/cart') }}
            >
              {item.available ? 'Thêm vào giỏ' : 'Tạm hết'}
            </button>
          </div>
          <div className="detail-safety"><ShieldAlert size={16} /><span>Giá demo · Ảnh minh họa · Chưa kết nối hệ thống thật</span></div>
          <button className="detail-help" onClick={() => navigate('/assistant')}><CircleHelp size={15} /> Hỏi trợ lý thực đơn demo</button>
        </div>
      </div>
    </div>
  )
}
