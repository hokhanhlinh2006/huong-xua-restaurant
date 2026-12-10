import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AdminLayout } from './components/AdminLayout'
import { PublicLayout } from './components/PublicLayout'
import { AppProvider } from './context/AppContext'
import { AdminCategoriesPage, AdminCustomersPage, AdminDashboardPage, AdminIngredientsPage, AdminMenuPage, AdminOrdersPage, AdminPaymentsPage } from './pages/AdminPages'
import { AssistantPage } from './pages/AssistantPage'
import { AuthPage } from './pages/AuthPage'
import { CartPage, CheckoutPage, CustomerOrdersPage, OrderSuccessPage } from './pages/CartCheckoutPages'
import { DishPage } from './pages/DishPage'
import { HomePage } from './pages/HomePage'
import { MenuPage } from './pages/MenuPage'

function NotFoundPage() {
  return (
    <div className="page-wrap not-found">
      <span className="eyebrow">404 · KHÔNG TÌM THẤY</span>
      <h1>Trang này chưa có trong prototype.</h1>
      <p>Hãy quay về trang chủ hoặc mở thực đơn để tiếp tục.</p>
      <a className="button button-dark" href="/">Về trang chủ</a>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          <Route element={<PublicLayout />} path="/">
            <Route index element={<HomePage />} />
            <Route path="menu" element={<MenuPage />} />
            <Route path="menu/:code" element={<DishPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="orders" element={<CustomerOrdersPage />} />
            <Route path="orders/success/:orderId" element={<OrderSuccessPage />} />
            <Route path="assistant" element={<AssistantPage />} />
          </Route>
          <Route path="/login" element={<AuthPage />} />
          <Route element={<AdminLayout />} path="/admin">
            <Route index element={<AdminDashboardPage />} />
            <Route path="menu" element={<AdminMenuPage />} />
            <Route path="categories" element={<AdminCategoriesPage />} />
            <Route path="orders" element={<AdminOrdersPage />} />
            <Route path="customers" element={<AdminCustomersPage />} />
            <Route path="ingredients" element={<AdminIngredientsPage />} />
            <Route path="payments" element={<AdminPaymentsPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  )
}
