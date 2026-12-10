import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Heart,
  Leaf,
  Sparkles,
  Soup,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { DishCard } from '../components/DishCard'
import { FoodImage } from '../components/Media'
import { Logo } from '../components/Logo'
import { DemoNotice } from '../components/Overlays'
import { useApp } from '../context/useApp'
import { brandImages } from '../data/brandImages'

const featuredDishes: Array<{
  code: keyof typeof brandImages.featured
  description: string
}> = [
  { code: 'MT001', description: 'Gợi ý khám phá từ danh mục Món thịt trong thực đơn mẫu.' },
  { code: 'HS003', description: 'Một lựa chọn thuộc nhóm Cá và hải sản của thực đơn mẫu.' },
  { code: 'RP003', description: 'Khám phá thêm danh mục Rau và món phụ.' },
  { code: 'CN001', description: 'Gợi ý từ nhóm Canh và món nước trong thực đơn.' },
  { code: 'CM002', description: 'Một lựa chọn thuộc nhóm Cơm và món ăn no.' },
]

export function HomePage() {
  const { menu, categories } = useApp()
  const visibleMenu = menu.filter((item) => item.visible)
  const highlights = featuredDishes.flatMap(({ code, description }) => {
    const item = visibleMenu.find((dish) => dish.code === code)
    if (!item) return []

    const image = brandImages.featured[code]
    return [{
      item: { ...item, imageUrl: image.src ?? '' },
      description,
      imageAlt: image.alt,
      imagePending: image.src === null,
    }]
  })

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-copy">
          <Logo variant="stacked" tone="light" className="hero-brand" />
          <div className="hero-kicker"><span /> TINH HOA ẨM THỰC VIỆT</div>
          <h1>Hương vị quê nhà –<br /><em>Gìn giữ qua từng <span className="hero-title-end">bữa cơm.</span></em></h1>
          <p className="hero-description">
            Từ những món ăn thân thuộc đến hương vị truyền thống được chăm chút, HƯƠNG XƯA mang đến trải nghiệm ẩm thực Việt ấm áp và trọn vẹn.
          </p>
          <div className="hero-actions">
            <Link className="button button-gold hero-primary" to="/menu">Khám phá thực đơn <ArrowRight size={17} /></Link>
            <Link className="button button-outline hero-secondary" to="/menu">Đặt món ngay <ArrowUpRight size={16} /></Link>
          </div>
          <div className="hero-footnote">
            <span>Ẩm thực Việt · Hương vị thân quen</span>
          </div>
          <a className="hero-scroll" href="#intro"><ArrowDown size={16} /><span>Cuộn để khám phá</span></a>
        </div>
        <div className="hero-media">
          <FoodImage
            src={brandImages.hero}
            alt="Ảnh concept mâm cơm Việt với món kho, cơm niêu, canh, rau và hoa sen; ảnh gợi cảm hứng, không xác nhận món trong thực đơn."
            className="hero-background"
            priority
          />
          <div className="hero-image-shade" />
          <span className="hero-caption">ẢNH CONCEPT · GỢI CẢM HỨNG</span>
        </div>
      </section>

      <div className="home-demo-note">
        <DemoNotice>
          Website đang ở giai đoạn prototype. Giá và thực đơn là dữ liệu mẫu; ảnh danh mục mang tính đại diện, còn ảnh món cụ thể chỉ hiển thị sau khi được đối chiếu.
        </DemoNotice>
      </div>

      <section className="home-intro" id="intro">
        <div className="home-intro-visual">
          <div className="intro-image-main">
            <FoodImage
              src={brandImages.intro}
              alt="Mâm cơm Việt trên bàn gỗ với món kho trong niêu đất, thịt kho trứng, canh, rau xanh xào, cơm trong giỏ tre và hoa sen."
              className="intro-image"
            />
          </div>
        </div>
        <div className="home-intro-copy">
          <span className="eyebrow">GIỚI THIỆU HƯƠNG XƯA</span>
          <h2>Một bữa cơm Việt, <em>đong đầy thân thuộc.</em></h2>
          <p>
            HƯƠNG XƯA trân trọng những hương vị gợi nhớ căn bếp gia đình. Nét truyền thống được kể lại bằng một trải nghiệm hiện đại, tinh tế và gần gũi.
          </p>
          <p className="intro-signature">Hương vị xưa – Trọn vẹn hôm nay.</p>
          <Link className="text-link" to="/menu">Tìm hiểu thực đơn <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="home-section category-section" id="menu-categories">
        <div className="section-heading">
          <div>
            <span className="eyebrow">TỪ BẾP NHÀ HƯƠNG XƯA</span>
            <h2>Mỗi món, một <em>miền ký ức.</em></h2>
            <p className="section-intro">Tám danh mục theo thực đơn mẫu, để bạn bắt đầu hành trình khám phá món Việt.</p>
          </div>
          <Link className="text-link" to="/menu">Xem toàn bộ thực đơn <ArrowUpRight size={17} /></Link>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => {
            const count = visibleMenu.filter((item) => item.categoryId === category.id).length
            const visual = brandImages.categories[category.id]
            return (
              <Link
                className={`category-tile category-tile-${index + 1}`}
                key={category.id}
                to={`/menu?category=${encodeURIComponent(category.id)}`}
              >
                {visual ? (
                  <FoodImage src={visual.src} alt={visual.alt} className="category-tile-image" />
                ) : (
                  <div className="category-image-placeholder" role="img" aria-label={`Ảnh đại diện cho ${category.name} đang chờ bổ sung`}>
                    <Logo variant="symbol" tone="light" />
                    <small>ẢNH ĐANG CHỜ BỔ SUNG</small>
                  </div>
                )}
                <span className="category-tile-shade" />
                <span className="category-tile-content">
                  <small>NHÓM MÓN · {String(index + 1).padStart(2, '0')}</small>
                  <strong>{category.name}</strong>
                  <span className="category-tile-bottom">
                    <small>{count} món trong menu mẫu</small>
                    <ArrowUpRight aria-hidden="true" size={17} />
                  </span>
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="home-section featured-section" id="featured">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CHỌN MỘT MÓN ĐỂ BẮT ĐẦU</span>
            <h2>Gợi ý cho <em>bữa cơm Việt.</em></h2>
            <p className="section-intro">Các lựa chọn chỉ dùng để trình diễn giao diện; chưa phải món nổi bật do chủ dự án xác nhận.</p>
          </div>
          <Link className="text-link" to="/menu">Khám phá thực đơn <ArrowUpRight size={17} /></Link>
        </div>
        <div className="dish-grid featured-grid">
          {highlights.map(({ item, description, imageAlt, imagePending }) => (
            <DishCard
              key={item.code}
              item={item}
              categories={categories}
              demoFeature
              imagePending={imagePending}
              description={description}
              imageAlt={imageAlt}
            />
          ))}
        </div>
      </section>

      <section className="experience-section">
        <div className="experience-photo-wrap">
          <FoodImage
            src={brandImages.experience}
            alt="Tô món nước Việt trong ánh sáng ấm; ảnh gợi cảm hứng, không xác nhận món cụ thể trong thực đơn."
            className="experience-photo"
          />
          <span className="image-note">ẢNH GỢI CẢM HỨNG</span>
        </div>
        <div className="experience-copy">
          <span className="eyebrow">TRẢI NGHIỆM ẨM THỰC</span>
          <h2>Ngồi lại bên nhau, <em>thưởng thức trọn vẹn.</em></h2>
          <p>
            Một bữa ăn ngon còn là khoảng thời gian sẻ chia. HƯƠNG XƯA mong mỗi lựa chọn trên bàn ăn đều gợi cảm giác ấm áp, thân quen.
          </p>
          <Link className="text-link" to="/menu">Khám phá món Việt <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="story-section" id="story">
        <div className="story-image-wrap">
          <FoodImage
            src={brandImages.story}
            alt="Món Việt được bày trên bàn ăn; ảnh cảm hứng, không xác nhận là món thuộc thực đơn HƯƠNG XƯA."
            className="story-image"
          />
          <div className="story-image-caption">ẢNH CẢM HỨNG · KHÔNG XÁC NHẬN MÓN TRONG MENU</div>
        </div>
        <div className="story-copy">
          <span className="eyebrow">CÂU CHUYỆN HƯƠNG XƯA</span>
          <h2>Giữ điều thân thuộc, <em>trọn vẹn hôm nay.</em></h2>
          <p>
            Từ cảm hứng bữa cơm gia đình, HƯƠNG XƯA kết nối hương vị Việt thân thuộc với trải nghiệm nhà hàng hiện đại. Mộc mạc trong tinh thần, chỉn chu trong từng chi tiết.
          </p>
          <Link className="button button-outline" to="/menu">Tìm món cho bữa cơm <ArrowRight size={16} /></Link>
          <div className="story-ornament" aria-hidden="true"><Logo variant="symbol" tone="primary" /></div>
        </div>
      </section>

      <section className="home-section values-section" id="why-huong-xua">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ĐIỀU HƯƠNG XƯA TRÂN TRỌNG</span>
            <h2>Gần gũi từ <em>những điều rõ ràng.</em></h2>
          </div>
        </div>
        <div className="values-grid">
          <article className="value-card">
            <span className="value-icon"><Soup size={22} strokeWidth={1.5} /></span>
            <h3>Hương vị thân quen</h3>
            <p>Bữa cơm Việt gần gũi là cảm hứng cho cách HƯƠNG XƯA kể câu chuyện thực đơn.</p>
          </article>
          <article className="value-card">
            <span className="value-icon"><Leaf size={22} strokeWidth={1.5} /></span>
            <h3>Trân trọng sự rõ ràng</h3>
            <p>Thông tin nguyên liệu và dị ứng chỉ được trình bày sau khi dữ liệu được xác minh.</p>
          </article>
          <article className="value-card">
            <span className="value-icon"><BookOpen size={22} strokeWidth={1.5} /></span>
            <h3>Dễ dàng lựa chọn</h3>
            <p>Tìm món, chuẩn bị giỏ và xem giá mẫu rõ ràng; đăng nhập trước khi xác nhận đơn.</p>
          </article>
        </div>
      </section>

      <section className="assistant-teaser">
        <div className="assistant-orbit"><Sparkles size={25} /></div>
        <div>
          <span className="eyebrow">BẠN ĐANG PHÂN VÂN?</span>
          <h2>Cùng chọn một món <em>thật hợp.</em></h2>
          <p>Trò chuyện thử với trợ lý thực đơn demo — chỉ gợi ý món và giá có trong danh sách mẫu.</p>
        </div>
        <Link className="button button-gold" to="/assistant">Thử tư vấn món <ArrowRight size={17} /></Link>
      </section>

      <section className="home-cta">
        <div className="home-cta-ornament" aria-hidden="true"><Heart size={20} /></div>
        <span className="eyebrow">HƯƠNG VỊ XƯA – TRỌN VẸN HÔM NAY</span>
        <h2>Cùng chọn món cho <em>bữa cơm tiếp theo.</em></h2>
        <p>Khám phá thực đơn mẫu HƯƠNG XƯA. Giá và hình ảnh món ăn đang được hoàn thiện.</p>
        <div className="home-cta-actions">
          <Link className="button button-gold" to="/menu">Khám phá thực đơn <ArrowRight size={17} /></Link>
          <Link className="home-cta-link" to="/menu">Đặt món ngay <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </div>
  )
}
