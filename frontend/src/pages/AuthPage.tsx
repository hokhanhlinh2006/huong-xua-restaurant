import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Brand } from '../components/Brand'
import { DemoNotice } from '../components/Overlays'
import { useApp } from '../context/useApp'
import type { Role } from '../types'

type AuthMode = 'login' | 'register' | 'forgot'

export function AuthPage() {
  const [params] = useSearchParams()
  const mode = (params.get('mode') as AuthMode | null) ?? 'login'
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<Role>('CUSTOMER')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const { login, register, showToast } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? (role === 'CUSTOMER' ? '/' : '/admin')

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    if (mode === 'forgot') {
      if (!email.includes('@')) return setError('Vui lòng nhập email hợp lệ.')
      showToast('Chức năng quên mật khẩu chỉ là giao diện; chưa gửi email.', 'info')
      return
    }
    if (mode === 'register') {
      if (name.trim().length < 2) return setError('Vui lòng nhập họ tên hợp lệ.')
      if (!email.includes('@')) return setError('Vui lòng nhập email hợp lệ.')
      if (password.length < 6) return setError('Mật khẩu demo cần tối thiểu 6 ký tự.')
      register(name, email)
      navigate('/')
      return
    }
    if (!email.includes('@') || password.length < 1) return setError('Nhập email và mật khẩu demo để tiếp tục.')
    login(email, role)
    navigate(from)
  }

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <Link to="/" className="auth-back"><ArrowLeft size={16} /> Trở về trang chủ</Link>
        <div className="auth-visual-copy">
          <span className="eyebrow">HƯƠNG XƯA</span>
          <h1>Một bữa ăn<br /><em>đưa ta về gần nhau.</em></h1>
          <p>Hương vị thân quen, dành cho những khoảnh khắc sum vầy.</p>
          <span className="auth-visual-seal">HX</span>
        </div>
      </div>
      <div className="auth-form-side">
        <div className="auth-brand-mobile"><Brand /></div>
        <div className="auth-form-wrap">
          <DemoNotice tone="blue">Đăng nhập/đăng ký mô phỏng. Không xác thực thật, không gửi dữ liệu tới máy chủ.</DemoNotice>
          <span className="eyebrow">{mode === 'register' ? 'BẮT ĐẦU HÀNH TRÌNH' : mode === 'forgot' ? 'HỖ TRỢ TÀI KHOẢN' : 'CHÀO MỪNG TRỞ LẠI'}</span>
          <h2>{mode === 'register' ? 'Tạo tài khoản demo' : mode === 'forgot' ? 'Khôi phục mật khẩu' : 'Đăng nhập'}</h2>
          <p className="auth-intro">
            {mode === 'register' ? 'Tài khoản chỉ được lưu trong phiên prototype trên trình duyệt.' : mode === 'forgot' ? 'Nhập email để xem trước giao diện khôi phục.' : 'Tiếp tục khám phá trải nghiệm Hương Xưa.'}
          </p>
          <form onSubmit={submit} className="auth-form">
            {mode === 'register' && (
              <label className="form-field">
                <span>Họ và tên</span>
                <div className="input-with-icon"><UserRound size={17} /><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nguyễn An" autoComplete="name" /></div>
              </label>
            )}
            <label className="form-field">
              <span>Email</span>
              <div className="input-with-icon"><Mail size={17} /><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="ban@example.test" autoComplete="email" /></div>
            </label>
            {mode !== 'forgot' && (
              <label className="form-field">
                <span>Mật khẩu demo</span>
                <div className="input-with-icon">
                  <LockKeyhole size={17} />
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Nhập bất kỳ mật khẩu demo" autoComplete={mode === 'register' ? 'new-password' : 'current-password'} />
                  <button type="button" className="input-action" aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
                </div>
              </label>
            )}
            {mode === 'login' && (
              <label className="form-field">
                <span>Vai trò trải nghiệm</span>
                <select value={role} onChange={(event) => setRole(event.target.value as Role)}>
                  <option value="CUSTOMER">CUSTOMER — Khách hàng demo</option>
                  <option value="STAFF">STAFF — Nhân viên demo</option>
                  <option value="ADMIN">ADMIN — Quản trị demo</option>
                </select>
                <small className="field-note">Chỉ dùng để xem các màn hình prototype; không phải phân quyền bảo mật.</small>
              </label>
            )}
            {error && <p className="form-error" role="alert">{error}</p>}
            <button type="submit" className="button button-dark full-button auth-submit">
              {mode === 'register' ? 'Tạo tài khoản demo' : mode === 'forgot' ? 'Xem hướng dẫn demo' : 'Vào trải nghiệm'} <ArrowRight size={16} />
            </button>
          </form>
          <div className="auth-alternatives">
            {mode === 'login' && <><span>Chưa có tài khoản?</span><Link to="/login?mode=register">Đăng ký demo</Link></>}
            {mode === 'register' && <><span>Đã có tài khoản?</span><Link to="/login">Đăng nhập</Link></>}
            {mode === 'forgot' && <><span>Đã nhớ mật khẩu?</span><Link to="/login">Quay lại</Link></>}
          </div>
          {mode === 'login' && <Link to="/login?mode=forgot" className="forgot-link">Quên mật khẩu?</Link>}
          <p className="auth-security-note">Thông tin demo chỉ phục vụ xem giao diện và có thể xóa bằng “Đặt lại dữ liệu demo”.</p>
        </div>
      </div>
    </div>
  )
}
