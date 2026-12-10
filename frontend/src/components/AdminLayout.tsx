import {
  ArrowLeft, ClipboardList, CreditCard, LayoutDashboard, LogOut,
  Menu as MenuIcon, Tags, Users, UtensilsCrossed, X, Leaf,
} from 'lucide-react'
import { useState } from 'react'
import { NavLink, Outlet, Link, Navigate } from 'react-router-dom'
import { useApp } from '../context/useApp'
import { Brand } from './Brand'
import { DemoNotice, ToastViewport } from './Overlays'

const links = [
  { to: '/admin', label: 'Tổng quan', icon: LayoutDashboard, end: true },
  { to: '/admin/menu', label: 'Quản lý món', icon: UtensilsCrossed },
  { to: '/admin/categories', label: 'Danh mục', icon: Tags },
  { to: '/admin/orders', label: 'Đơn hàng', icon: ClipboardList },
  { to: '/admin/customers', label: 'Khách hàng', icon: Users },
  { to: '/admin/ingredients', label: 'Nguyên liệu', icon: Leaf },
  { to: '/admin/payments', label: 'Thanh toán', icon: CreditCard },
]

export function AdminLayout() {
  const { user, orders, logout, resetDemo } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const pendingOrderCount = orders.filter((order) => order.status === 'PENDING').length

  if (!user || (user.role !== 'ADMIN' && user.role !== 'STAFF')) {
    return <Navigate to="/login" replace state={{ from: '/admin' }} />
  }

  return (
    <div className="admin-frame">
      <aside className={`admin-sidebar ${mobileOpen ? 'admin-sidebar-open' : ''}`}>
        <div className="admin-brand-row">
          <Brand compact />
          <button className="icon-button quiet sidebar-close" aria-label="Đóng menu" onClick={() => setMobileOpen(false)}>
            <X size={19} />
          </button>
        </div>
        <div className="admin-workspace">
          <span className="workspace-avatar">HX</span>
          <span><strong>Hương Xưa</strong><small>Không gian quản trị</small></span>
          <span className="workspace-caret">⌄</span>
        </div>
        <div className="sidebar-label">MENU QUẢN LÝ</div>
        <nav className="admin-nav" aria-label="Điều hướng quản trị">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setMobileOpen(false)}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
              {to === '/admin/orders' && pendingOrderCount > 0 && <i className="nav-count">{pendingOrderCount}</i>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-profile">
            <span className="avatar-initial">{user.name.slice(0, 1)}</span>
            <span><strong>{user.name}</strong><small>{user.role} · demo</small></span>
          </div>
          <button type="button" className="sidebar-action" onClick={resetDemo}>Đặt lại dữ liệu demo</button>
          <button type="button" className="sidebar-action logout-action" onClick={logout}><LogOut size={15} /> Đăng xuất</button>
        </div>
      </aside>
      {mobileOpen && <button className="sidebar-scrim" aria-label="Đóng menu" onClick={() => setMobileOpen(false)} />}
      <div className="admin-main">
        <header className="admin-topbar">
          <button className="icon-button quiet admin-mobile-toggle" aria-label="Mở menu quản trị" onClick={() => setMobileOpen(true)}>
            <MenuIcon size={21} />
          </button>
          <Link className="back-to-site" to="/"><ArrowLeft size={16} /> Về trang khách hàng</Link>
          <div className="admin-topbar-right">
            <span className="demo-pill"><i /> DEMO MODE</span>
            <span className="admin-top-avatar">{user.name.slice(0, 1)}</span>
          </div>
        </header>
        <div className="admin-content">
          <DemoNotice tone="blue">
            Mọi số liệu và thao tác trong khu vực này chỉ là mô phỏng trên trình duyệt; chưa kết nối Backend.
          </DemoNotice>
          <Outlet />
        </div>
      </div>
      <ToastViewport />
    </div>
  )
}
