import { ArrowLeft, ArrowUp, Bot, CircleAlert, Sparkles, UserRound } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { DemoNotice } from '../components/Overlays'
import { useApp } from '../context/useApp'
import { formatMoney } from '../utils/format'

type Message = { role: 'assistant' | 'user'; text: string }

function normalize(value: string) {
  return value.toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
}

function suggestReply(input: string, menu: ReturnType<typeof useApp>['menu'], categories: ReturnType<typeof useApp>['categories']) {
  const text = normalize(input)
  if (/di ung|di ung|allerg|thanh phan|nguyen lieu|an toan|can tranh/.test(text)) {
    return 'Dữ liệu nguyên liệu và dị ứng trong prototype chưa được nhà hàng xác minh đầy đủ. Mình không thể kết luận món nào an toàn; bạn vui lòng hỏi nhân viên trước khi chọn món.'
  }
  if (/cay|it cay|khong cay/.test(text)) {
    return 'Thực đơn mẫu chưa có mức cay được xác minh cho từng món. Mình chưa thể lọc hoặc cam kết món ít cay; bạn vui lòng hỏi nhân viên.'
  }

  const category = categories.find((item) => text.includes(normalize(item.name)))
    ?? (text.includes('rau') ? categories.find((item) => item.name === 'Rau và món phụ') : undefined)
    ?? (text.includes('thit') || text.includes('ga') ? categories.find((item) => item.name === 'Món thịt') : undefined)
    ?? (text.includes('com') ? categories.find((item) => item.name === 'Cơm và món ăn no') : undefined)
    ?? (text.includes('hai san') || text.includes('ca') ? categories.find((item) => item.name === 'Cá và hải sản') : undefined)

  let candidates = category ? menu.filter((item) => item.categoryId === category.id) : menu
  const budgetMatch = text.match(/(\d+(?:[.,]\d+)?)\s*(k|nghin|ngan)?/)
  if (budgetMatch) {
    const amount = Number(budgetMatch[1].replace(',', '.')) * (budgetMatch[2] ? 1000 : 1)
    if (amount >= 10000) candidates = candidates.filter((item) => item.price <= amount)
  }
  candidates = candidates.filter((item) => item.visible && item.available).slice(0, 3)

  if (!candidates.length) {
    return 'Mình chưa tìm thấy món phù hợp trong danh sách demo hiện tại. Bạn có thể thử hỏi theo tên hoặc danh mục món.'
  }
  const intro = category
    ? `Trong danh mục ${category.name}, bạn có thể tham khảo:`
    : 'Một vài món có trong thực đơn demo:'
  return `${intro}\n${candidates.map((item) => `• ${item.name} — ${formatMoney(item.price)}`).join('\n')}\n\nTên món và giá lấy từ dữ liệu mẫu. Mình chưa có thông tin đã xác minh về nguyên liệu, khẩu phần hay mức cay.`
}

export function AssistantPage() {
  const { menu, categories } = useApp()
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: 'Xin chào, mình là trợ lý thực đơn demo của Hương Xưa. Bạn đang muốn tìm món theo danh mục, tên món hay ngân sách?' },
  ])
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const send = (value = draft) => {
    const text = value.trim()
    if (!text || pending) return
    setMessages((current) => [...current, { role: 'user', text }])
    setDraft('')
    setPending(true)
    window.setTimeout(() => {
      setMessages((current) => [...current, { role: 'assistant', text: suggestReply(text, menu, categories) }])
      setPending(false)
      inputRef.current?.focus()
    }, 420)
  }

  return (
    <div className="assistant-page page-wrap">
      <Link to="/" className="back-link"><ArrowLeft size={15} /> Trang chủ</Link>
      <div className="assistant-heading">
        <span className="assistant-heading-icon"><Sparkles size={22} /></span>
        <div><span className="eyebrow">HƯƠNG XƯA · FOOD ASSISTANT</span><h1>Chọn món <em>cùng nhau.</em></h1></div>
      </div>
      <DemoNotice tone="blue">AI demo chưa kết nối LLM/Backend. Gợi ý chỉ dựa trên tên, danh mục và giá trong menu mẫu; không đưa ra cam kết dị ứng hoặc mức cay.</DemoNotice>
      <div className="assistant-chat">
        <div className="assistant-chat-top"><span className="bot-avatar"><Bot size={19} /></span><div><strong>Trợ lý thực đơn</strong><small><i /> Đang ở chế độ demo</small></div><span className="chat-demo-label">MOCK RESPONSE</span></div>
        <div className="chat-messages" aria-live="polite">
          {messages.map((message, index) => (
            <div className={`chat-message chat-${message.role}`} key={`${message.role}-${index}`}>
              <span className="chat-avatar">{message.role === 'assistant' ? <Bot size={16} /> : <UserRound size={16} />}</span>
              <div className="chat-bubble">{message.text.split('\n').map((line, lineIndex) => <span key={lineIndex}>{line || '\u00a0'}<br /></span>)}</div>
            </div>
          ))}
          {pending && <div className="chat-message chat-assistant"><span className="chat-avatar"><Bot size={16} /></span><div className="typing-indicator"><i /><i /><i /></div></div>}
        </div>
        <div className="suggested-prompts">
          {['Có món rau nào không?', 'Gợi ý món ăn cùng cơm', 'Tôi muốn món ít cay', 'Món nào dưới 100k?'].map((prompt) => (
            <button type="button" key={prompt} onClick={() => send(prompt)}>{prompt}</button>
          ))}
        </div>
        <form className="chat-composer" onSubmit={(event) => { event.preventDefault(); send() }}>
          <input ref={inputRef} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Hỏi về thực đơn demo..." aria-label="Nhập câu hỏi" />
          <button type="submit" disabled={!draft.trim() || pending} aria-label="Gửi câu hỏi"><ArrowUp size={18} /></button>
        </form>
        <div className="chat-footnote"><CircleAlert size={13} /> Không nhập thông tin cá nhân hoặc nội dung nhạy cảm vào prototype.</div>
      </div>
      <div className="assistant-bottom-link"><span>Muốn tự chọn món?</span><Link to="/menu">Xem toàn bộ thực đơn <ArrowRightInline /></Link></div>
    </div>
  )
}

function ArrowRightInline() {
  return <span aria-hidden="true">↗</span>
}
