import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import NoahLogo from '../components/NoahLogo'

const GREETINGS = [
  'Welkom. Ik ben er voor je. Hoe gaat het vandaag met je?',
  'Dag. Wat brengt je hier vanavond?',
  'Welkom terug. Hoe voel je je op dit moment?',
]

function NoahAvatar() {
  return (
    <div
      className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center"
      style={{ background: 'radial-gradient(circle at 40% 40%, #CC5500, #1A1A1A)' }}
    >
      <svg viewBox="0 0 28 28" width="16" height="16" fill="none">
        <path d="M5 18 Q10 11 14 14 Q18 17 23 10" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex items-start gap-2 fade-slide-in">
      <NoahAvatar />
      <div className="bg-[#FFF3EA] rounded-full px-4 py-2.5 inline-flex items-center gap-1.5">
        <div className="w-2 h-2 bg-[#FF6B00] rounded-full typing-dot" />
        <div className="w-2 h-2 bg-[#FF6B00] rounded-full typing-dot" />
        <div className="w-2 h-2 bg-[#FF6B00] rounded-full typing-dot" />
      </div>
    </div>
  )
}

function NoahMessage({ text }) {
  return (
    <div className="flex items-start gap-2 fade-slide-in">
      <NoahAvatar />
      <p className="text-[#1A1A1A] text-base leading-relaxed max-w-[80%]">
        {text}
      </p>
    </div>
  )
}

function UserMessage({ text }) {
  return (
    <div className="self-end max-w-[80%] bg-white rounded-2xl rounded-tr-sm px-4 py-2.5 shadow-sm fade-slide-in">
      <p className="text-[#1A1A1A] text-base">{text}</p>
    </div>
  )
}

const NOAH_RESPONSES = [
  'Dank je dat je dat met me deelt. Vertel me er wat meer over.',
  'Ik begrijp dat volledig. Hoe lang voel je je al zo?',
  'Dat klinkt zwaar. Wat helpt je op zulke momenten?',
  'Je doet goed door hierover te praten. Wat zou je in deze situatie willen veranderen?',
  'Dat is heel begrijpelijk. Hoe reageer je normaal op zo\'n gevoel?',
  'Ik waardeer je openheid. Laten we dit samen bekijken.',
]

export default function ChatScreen() {
  const navigate = useNavigate()
  const [messages, setMessages] = useState([])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [inputFocused, setInputFocused] = useState(false)
  const messagesEndRef = useRef(null)
  const responseIndex = useRef(0)

  useEffect(() => {
    const greeting = GREETINGS[Math.floor(Math.random() * GREETINGS.length)]
    setTimeout(() => {
      setMessages([{ id: 1, type: 'noah', text: greeting }])
    }, 300)
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = () => {
    if (!inputText.trim()) return

    const userMsg = { id: Date.now(), type: 'user', text: inputText.trim() }
    setMessages((prev) => [...prev, userMsg])
    setInputText('')
    setIsTyping(true)

    const delay = 1000 + Math.random() * 1000
    setTimeout(() => {
      setIsTyping(false)
      const response = NOAH_RESPONSES[responseIndex.current % NOAH_RESPONSES.length]
      responseIndex.current++
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), type: 'noah', text: response },
      ])
    }, delay)
  }

  return (
    <div className="min-h-screen bg-[#FFFAF5] flex flex-col">
      {/* Topbar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#FFFAF5] border-b border-[#F0E8DF] max-w-[430px] mx-auto">
        <div className="flex items-center justify-between px-5 py-4">
          <button
            onClick={() => navigate('/instellingen')}
            className="text-[#1A1A1A] p-1"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'radial-gradient(circle at 40% 40%, #CC5500, #1A1A1A)' }}
            >
              <svg viewBox="0 0 32 32" width="18" height="18" fill="none">
                <path d="M6 22 Q11 13 16 16 Q21 19 26 12" stroke="rgba(255,255,255,0.9)" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <span className="font-inter font-semibold text-[#1A1A1A]">Noah AI</span>
          </div>

          <button className="text-[#FF6B00] p-1">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1.24h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6 6l.9-.9a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 pt-[72px] pb-[80px] px-5 flex flex-col gap-4">
        {messages.map((msg) =>
          msg.type === 'noah' ? (
            <NoahMessage key={msg.id} text={msg.text} />
          ) : (
            <UserMessage key={msg.id} text={msg.text} />
          )
        )}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#FFFAF5] border-t border-[#F0E8DF] max-w-[430px] mx-auto">
        <div className="flex items-center gap-3 px-4 py-3">
          <button className="text-[#888888] flex-shrink-0">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onFocus={() => setInputFocused(true)}
            onBlur={() => setInputFocused(false)}
            placeholder="Stuur een bericht..."
            className="flex-1 bg-[#FFF3EA] rounded-full h-11 px-5 text-base text-[#1A1A1A] outline-none placeholder:text-[#888888] transition-all duration-150"
            style={{
              border: 'none',
              boxShadow: inputFocused ? '0 0 0 2px #FF6B00' : 'none',
            }}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          />

          <button
            onClick={sendMessage}
            className={`flex-shrink-0 transition-colors ${
              inputText.trim() ? 'text-[#FF6B00]' : 'text-[#888888]'
            }`}
          >
            {inputText.trim() ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
