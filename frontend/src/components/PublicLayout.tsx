import { Menu, ShoppingBag, UserRound, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useApp } from '../context/useApp'
import { Brand } from './Brand'
import { ToastViewport } from './Overlays'

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, cart, logout, showToast } = useApp()
  const count = cart.reduce((sum, line) => sum + line.quantity, 0)

  const closeMenu = () => setMobileOpen(false)
  const nav = (
    <>
      <NavLink end to="/" onClick={closeMenu}>Trang chủ</NavLink>
      <NavLink to="/menu" onClick={closeMenu}>Thực đơn</NavLink>
      <a href="/#intro" onClick={closeMenu}>Giới thiệu</a>
      <a href="/#featured" onClick={closeMenu}>Món nổi bật</a>
      <a href="/#story" onClick={closeMenu}>Câu chuyện</a>
      <NavLink to="/assistant" onClick={closeMenu}>Tư vấn món</NavLink>
      {user?.role === 'CUSTOMER' && <NavLink to="/orders" onClick={closeMenu}>Đơn của tôi</NavLink>}
      {(user?.role === 'STAFF' || user?.role === 'ADMIN') && <NavLink to="/admin" onClick={closeMenu}>Quản trị</NavLink>}
    </>
  )

  return (
    <>
      <div className="prototype-ribbon">
        <span>TRẢI NGHIỆM PROTOTYPE</span>
        <i />
        <span>Dữ liệu demo · Chưa kết nối hệ thống thật</span>
      </div>
      <header className="site-header">
        <div className="site-header-inner">
          <Brand />
          <nav className={`main-nav ${mobileOpen ? 'main-nav-open' : ''}`} aria-label="Điều hướng chính">
            {nav}
            <div className="mobile-nav-extra">
              <Link to="/cart" onClick={closeMenu}>Giỏ hàng ({count})</Link>
              <Link className="nav-order-link" to="/menu" onClick={closeMenu}>Đặt món</Link>
              {user ? (
                <>
                  <Link to={user.role === 'CUSTOMER' ? '/orders' : '/admin'} onClick={closeMenu}>
                    {user.role === 'CUSTOMER' ? 'Đơn của tôi' : 'Quản trị'}
                  </Link>
                  <button className="text-button" onClick={() => { logout(); closeMenu() }}>Đăng xuất</button>
                </>
              ) : (
                <Link to="/login" onClick={closeMenu}>Đăng nhập</Link>
              )}
            </div>
          </nav>
          <div className="header-actions">
            <Link className="header-order" to="/menu">Đặt món</Link>
            <Link aria-label={`Giỏ hàng, ${count} món`} className="header-cart" to="/cart">
              <ShoppingBag size={19} />
              <span>Giỏ hàng</span>
              <b>{count}</b>
            </Link>
            {user ? (
              <div className="header-user">
                <Link className="user-chip" to={user.role === 'CUSTOMER' ? '/orders' : '/admin'}>
                  <UserRound size={17} /><span>{user.role}</span>
                </Link>
                <button className="text-button logout-button" onClick={logout}>Thoát</button>
              </div>
            ) : (
              <Link className="header-login" to="/login">Đăng nhập</Link>
            )}
            <button
              className="mobile-menu-button"
              type="button"
              aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
      <main className="public-main"><Outlet /></main>
      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <Brand variant="stacked" tone="light" />
            <p>Ẩm thực Việt thân thuộc trong trải nghiệm nhà hàng hiện đại, tinh tế và gần gũi.</p>
          </div>
          <div className="footer-links">
            <span className="eyebrow">ĐIỀU HƯỚNG</span>
            <Link to="/">Trang chủ</Link>
            <Link to="/menu">Thực đơn</Link>
            <Link to="/assistant">Tư vấn món ăn</Link>
            <Link to="/cart">Giỏ hàng</Link>
          </div>
          <div className="footer-note">
            <span className="eyebrow">NHÀ HÀNG & LIÊN HỆ</span>
            <p>Địa chỉ, điện thoại và giờ hoạt động chưa được cung cấp; sẽ cập nhật khi có thông tin chính thức.</p>
            <button type="button" className="footer-demo-link" onClick={() => showToast('Đây là giao diện prototype, chưa kết nối hệ thống nhà hàng.', 'info')}>
              Về prototype <span>↗</span>
            </button>
          </div>
          <div className="footer-note footer-policy">
            <span className="eyebrow">CHÍNH SÁCH</span>
            <p>Nội dung chính sách sẽ được bổ sung sau khi chủ dự án xác nhận thông tin chính thức.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 HƯƠNG XƯA · Giao diện trải nghiệm</span>
          <span>Hương vị xưa – Trọn vẹn hôm nay.</span>
        </div>
      </footer>
      <ToastViewport />
    </>
  )
}
