import type { DemoOrder, OrderStatus } from '../types'

const now = Date.now()
const past = (minutes: number) => new Date(now - minutes * 60_000).toISOString()

const sampleOrder = (
  id: string,
  customerId: string,
  customerName: string,
  status: OrderStatus,
  minutesAgo: number,
  dishCode: string,
  dishName: string,
  price: number,
): DemoOrder => ({
  id,
  customerId,
  customerName,
  createdAt: past(minutesAgo),
  type: 'DINE_IN',
  tableCode: 'B01',
  status,
  paymentMethod: 'CASH',
  paymentStatus: status === 'COMPLETED' ? 'PAID' : 'UNPAID',
  paymentConfirmedBy: status === 'COMPLETED' ? 'Nhân viên demo' : undefined,
  paymentConfirmedAt: status === 'COMPLETED' ? past(minutesAgo - 8) : undefined,
  items: [{ dishCode, name: dishName, unitPrice: price, quantity: 2 }],
  history: [{ status, actor: 'Dữ liệu mẫu', at: past(minutesAgo) }],
  demoOnly: true,
})

export const seedOrders: DemoOrder[] = [
  sampleOrder('HX-DEMO-1042', 'cus-01', 'Minh Anh (demo)', 'PREPARING', 18, 'MT001', 'Thịt kho tàu', 95000),
  sampleOrder('HX-DEMO-1041', 'cus-02', 'Quốc Bảo (demo)', 'CONFIRMED', 25, 'HS001', 'Cá kho tộ', 110000),
  sampleOrder('HX-DEMO-1040', 'cus-03', 'Thu Hà (demo)', 'READY', 39, 'LA002', 'Lẩu gà lá é', 299000),
  sampleOrder('HX-DEMO-1039', 'cus-04', 'Gia Huy (demo)', 'COMPLETED', 61, 'KV002', 'Nem rán truyền thống', 55000),
  sampleOrder('HX-DEMO-1038', 'cus-05', 'Khánh Linh (demo)', 'PENDING', 8, 'RP001', 'Rau muống xào tỏi', 45000),
  sampleOrder('HX-DEMO-1037', 'cus-06', 'Phương Mai (demo)', 'CANCELLED', 120, 'CM001', 'Cơm trắng', 15000),
]

export const seedCustomers = [
  { id: 'cus-01', name: 'Minh Anh (demo)', email: 'minhanh@example.test', phone: '0900000001', orderCount: 6 },
  { id: 'cus-02', name: 'Quốc Bảo (demo)', email: 'quocbao@example.test', phone: '0900000002', orderCount: 4 },
  { id: 'cus-03', name: 'Thu Hà (demo)', email: 'thuha@example.test', phone: '0900000003', orderCount: 3 },
  { id: 'cus-04', name: 'Gia Huy (demo)', email: 'giahuy@example.test', phone: '0900000004', orderCount: 8 },
  { id: 'cus-05', name: 'Khánh Linh (demo)', email: 'khanhlinh@example.test', phone: '0900000005', orderCount: 2 },
  { id: 'cus-06', name: 'Phương Mai (demo)', email: 'phuongmai@example.test', phone: '0900000006', orderCount: 5 },
]

export const revenueByDay = [
  { label: 'T2', amount: 4.2 },
  { label: 'T3', amount: 5.8 },
  { label: 'T4', amount: 4.7 },
  { label: 'T5', amount: 7.1 },
  { label: 'T6', amount: 6.4 },
  { label: 'T7', amount: 9.2 },
  { label: 'CN', amount: 8.1 },
]
