import type { Category, MenuItem } from '../types'

export const seedCategories: Category[] = [
  { id: 'cat-01', name: 'Khai vị' },
  { id: 'cat-02', name: 'Món thịt' },
  { id: 'cat-03', name: 'Cá và hải sản' },
  { id: 'cat-04', name: 'Rau và món phụ' },
  { id: 'cat-05', name: 'Canh và món nước' },
  { id: 'cat-06', name: 'Cơm và món ăn no' },
  { id: 'cat-07', name: 'Lẩu' },
  { id: 'cat-08', name: 'Đồ uống và tráng miệng' },
]

const categoryImages: Record<string, string> = {
  'cat-01': 'photo-1547592180-85f173990554',
  'cat-02': 'photo-1555126634-323283e090fa',
  'cat-03': 'photo-1559737558-2f5a35f4523b',
  'cat-04': 'photo-1540420773420-3366772f4999',
  'cat-05': 'photo-1547592166-23ac45744acd',
  'cat-06': 'photo-1512058564366-18510be2db19',
  'cat-07': 'photo-1563245372-f21724e3856d',
  'cat-08': 'photo-1564890369478-c89ca6d9cde9',
}

function photo(categoryId: string) {
  const imageId = categoryImages[categoryId] ?? categoryImages['cat-01']
  return `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=960&q=82`
}

const dishes: Array<[string, string, string, number, string?]> = [
  ['KV001', 'Gỏi cuốn tôm thịt', 'cat-01', 45000],
  ['KV002', 'Nem rán truyền thống', 'cat-01', 55000],
  ['KV003', 'Đậu phụ chiên sả', 'cat-01', 45000],
  ['KV004', 'Bánh bột lọc', 'cat-01', 50000],
  ['MT001', 'Thịt kho tàu', 'cat-02', 95000],
  ['MT002', 'Thịt rang cháy cạnh', 'cat-02', 95000],
  ['MT003', 'Gà rang gừng', 'cat-02', 115000],
  ['MT004', 'Sườn rim mặn ngọt', 'cat-02', 125000],
  ['MT005', 'Ba chỉ rang riềng', 'cat-02', 105000],
  ['HS001', 'Cá kho tộ', 'cat-03', 110000],
  ['HS002', 'Cá chiên sốt mắm', 'cat-03', 125000],
  ['HS003', 'Tôm rang thịt', 'cat-03', 145000],
  ['HS004', 'Ngao hấp sả', 'cat-03', 95000],
  ['RP001', 'Rau muống xào tỏi', 'cat-04', 45000],
  ['RP002', 'Ngọn su su xào tỏi', 'cat-04', 55000],
  ['RP003', 'Rau củ luộc kho quẹt', 'cat-04', 75000],
  ['RP004', 'Cải xào nấm', 'cat-04', 55000],
  ['RP005', 'Cà pháo mắm tôm', 'cat-04', 35000],
  ['RP006', 'Dưa cải muối', 'cat-04', 25000],
  ['CN001', 'Canh cua rau đay', 'cat-05', 65000],
  ['CN002', 'Canh chua cá', 'cat-05', 85000],
  ['CN003', 'Canh sườn nấu chua', 'cat-05', 75000],
  ['CN004', 'Canh bí nấu tôm', 'cat-05', 55000],
  ['CM001', 'Cơm trắng', 'cat-06', 15000],
  ['CM002', 'Cơm rang dưa bò', 'cat-06', 75000],
  ['CM003', 'Cơm sườn nướng', 'cat-06', 85000],
  ['CM004', 'Cơm gà xối mỡ', 'cat-06', 75000],
  ['CM005', 'Xôi gà', 'cat-06', 65000],
  ['LA001', 'Lẩu riêu cua bắp bò', 'cat-07', 329000, 'Nồi'],
  ['LA002', 'Lẩu gà lá é', 'cat-07', 299000, 'Nồi'],
  ['LA003', 'Lẩu hải sản', 'cat-07', 399000, 'Nồi'],
  ['LA004', 'Lẩu bò nhúng dấm', 'cat-07', 329000, 'Nồi'],
  ['LA005', 'Lẩu gà nấm', 'cat-07', 299000, 'Nồi'],
  ['DU001', 'Trà sen', 'cat-08', 35000],
  ['DU002', 'Trà đào', 'cat-08', 35000],
  ['DU003', 'Nước ép cam', 'cat-08', 40000],
  ['DU004', 'Chè hạt sen', 'cat-08', 45000],
  ['DU005', 'Quất mật ong', 'cat-08', 30000],
]

export const seedMenu: MenuItem[] = dishes.map(
  ([code, name, categoryId, price, unit]) => ({
    code,
    name,
    categoryId,
    price,
    imageUrl: photo(categoryId),
    unit,
    visible: true,
    available: true,
  }),
)

export const getCategoryImage = (categoryId: string) => photo(categoryId)
