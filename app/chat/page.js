'use client'
import { useState, useRef, useEffect } from 'react'
import Navbar from '../../components/Navbar'
import { chatModels, mockChatMessages } from '../../lib/mockData'

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 justify-start">
      <div className="w-8 h-8 hexagon bg-gold/20 flex items-center justify-center flex-shrink-0">
        <span className="text-gold text-xs font-syne font-bold">A</span>
      </div>
      <div className="bg-navy-800 border border-navy-600 rounded-2xl rounded-br-sm px-5 py-3">
        <div className="flex gap-1.5 items-center h-4">
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className="w-2 h-2 rounded-full bg-gold/60"
              style={{ animation: `bounce 1.4s ease-in-out ${i * 0.16}s infinite` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function ChatMessage({ msg, index }) {
  const isUser = msg.role === 'user'
  const langBadge = { ar: 'عربي', fr: 'FR', dz: 'دارجة' }

  return (
    <div
      className={`flex items-end gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
      style={{ animation: `fadeInUp 0.4s ease ${index * 0.1}s forwards`, opacity: 0 }}
    >
      {!isUser && (
        <div className="w-8 h-8 hexagon bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center flex-shrink-0 animate-pulse-gold">
          <span className="text-navy-950 text-xs font-syne font-bold">A</span>
        </div>
      )}

      <div className={`max-w-[80%] group`}>
        {!isUser && (
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-gray-500 text-xs font-dm">Atlas Ultra 2.0</span>
            {msg.lang && (
              <span className="bg-teal/10 text-teal text-xs px-2 py-0.5 rounded-full font-dm border border-teal/20">
                {langBadge[msg.lang]}
              </span>
            )}
          </div>
        )}
        <div
          className={`px-5 py-3.5 rounded-2xl ${
            isUser
              ? 'bg-gradient-to-br from-gold to-gold-dark text-navy-950 rounded-bl-sm font-dm font-medium'
              : 'bg-navy-800 border border-navy-600 text-gray-200 rounded-br-sm font-dm'
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-line">{msg.content}</p>
        </div>
        {isUser && (
          <div className="text-left mt-1">
            <span className="text-gray-600 text-xs font-dm">أنت</span>
          </div>
        )}
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full bg-navy-700 border border-navy-600 flex items-center justify-center flex-shrink-0">
          <span className="text-gray-400 text-xs">👤</span>
        </div>
      )}
    </div>
  )
}

export default function ChatPage() {
  const [messages, setMessages] = useState(mockChatMessages)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [selectedModel, setSelectedModel] = useState('atlas-ultra')
  const [showModelPicker, setShowModelPicker] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const simulatedReplies = [
    'شكراً لسؤالك! AtlasDZ مصمم لفهم اللغة الجزائرية بكل تنوعاتها — العربية الفصحى، الدارجة، والفرنسية. نحن ندرب نماذجنا على بيانات محلية لضمان أعلى دقة في السياق الجزائري.',
    'بكل سرور! يمكنني مساعدتك في تحليل الوثائق، الإجابة على الأسئلة، أو كتابة المحتوى. قدراتي تشمل: معالجة اللغات الثلاث، استخراج المعلومات، والتلخيص التلقائي.',
    'C\'est une excellente question! AtlasDZ est la première plateforme d\'IA souveraine d\'Algérie, développée entièrement par des équipes algériennes pour répondre aux besoins spécifiques du marché local.',
    'واه، هذا سؤال مزيان! AtlasDZ قادر يعاون في أي حاجة — من الكتابة، التحليل، حتى الترجمة بين العربية والفرنسية والدارجة. كيما تحب نكمل؟',
  ]

  const handleSend = () => {
    const trimmed = input.trim()
    if (!trimmed) return
    setMessages(prev => [...prev, { role: 'user', content: trimmed, lang: 'ar' }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      const reply = simulatedReplies[Math.floor(Math.random() * simulatedReplies.length)]
      setMessages(prev => [...prev, { role: 'assistant', content: reply, lang: 'ar' }])
    }, 1800 + Math.random() * 800)
  }

  const selectedModelData = chatModels.find(m => m.id === selectedModel)

  return (
    <div className="min-h-screen bg-navy-950 flex flex-col">
      <Navbar />

      <div className="flex-1 flex pt-16 max-w-5xl mx-auto w-full px-4 sm:px-6">
        <div className="flex-1 flex flex-col py-6 gap-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-syne font-bold text-2xl text-white">Atlas Chat</h1>
              <p className="text-gray-500 text-sm font-dm">محادثة ذكية بالعربية، الفرنسية، والدارجة</p>
            </div>
            {/* Model selector */}
            <div className="relative">
              <button
                onClick={() => setShowModelPicker(!showModelPicker)}
                className="atlas-card rounded-xl px-4 py-2.5 flex items-center gap-3 hover:border-gold/40 transition-all"
              >
                <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
                <div className="text-right">
                  <div className="text-white text-sm font-syne font-semibold">{selectedModelData?.name}</div>
                  <div className="text-gray-500 text-xs font-dm">النموذج المختار</div>
                </div>
                <span className="text-gray-500 text-xs">▼</span>
              </button>

              {showModelPicker && (
                <div className="absolute top-full mt-2 right-0 w-72 bg-navy-800 border border-navy-600 rounded-2xl shadow-2xl z-50 overflow-hidden">
                  {chatModels.map(model => (
                    <button
                      key={model.id}
                      onClick={() => { setSelectedModel(model.id); setShowModelPicker(false) }}
                      className={`w-full px-4 py-3.5 text-right flex items-start gap-3 hover:bg-navy-700 transition-colors ${selectedModel === model.id ? 'bg-gold/5' : ''}`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-white text-sm font-syne font-semibold">{model.name}</span>
                          {model.badge && (
                            <span className="bg-gold/20 text-gold text-xs px-2 py-0.5 rounded-full font-dm">{model.badge}</span>
                          )}
                        </div>
                        <p className="text-gray-500 text-xs font-dm mt-0.5">{model.desc}</p>
                      </div>
                      {selectedModel === model.id && <span className="text-gold text-sm">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Chat window */}
          <div className="flex-1 atlas-card rounded-2xl flex flex-col overflow-hidden" style={{ minHeight: '500px' }}>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* Welcome message */}
              <div className="text-center py-4">
                <div className="inline-flex items-center gap-2 bg-gold/5 border border-gold/20 rounded-full px-4 py-1.5">
                  <span className="text-gold text-xs font-dm">✦ Atlas Ultra 2.0 جاهز للمساعدة ✦</span>
                </div>
              </div>

              {messages.map((msg, i) => (
                <ChatMessage key={i} msg={msg} index={i} />
              ))}

              {typing && <TypingIndicator />}
              <div ref={bottomRef} />
            </div>

            {/* Quick prompts */}
            <div className="px-6 py-3 border-t border-navy-600 flex gap-2 overflow-x-auto">
              {[
                'ما هو الذكاء الاصطناعي السيادي؟',
                'اشرح لي Atlas-LLM',
                'Comment utiliser l\'API?',
                'واش تقدر تعاونني؟',
              ].map(prompt => (
                <button
                  key={prompt}
                  onClick={() => setInput(prompt)}
                  className="flex-shrink-0 bg-navy-700 hover:bg-navy-600 text-gray-400 hover:text-gold border border-navy-600 hover:border-gold/30 text-xs font-dm px-3 py-1.5 rounded-full transition-all"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input area */}
            <div className="p-4 border-t border-navy-600">
              <div className="flex items-end gap-3 bg-navy-700 rounded-2xl border border-navy-600 focus-within:border-gold/40 transition-all p-3">
                <textarea
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleSend()
                    }
                  }}
                  placeholder="اكتب رسالتك هنا... Écrivez votre message... واش تبغي تقول؟"
                  rows={1}
                  className="flex-1 bg-transparent text-white placeholder-gray-600 text-sm font-dm resize-none outline-none leading-relaxed min-h-[24px] max-h-32"
                  style={{ overflowY: 'auto' }}
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || typing}
                  className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    input.trim() && !typing
                      ? 'btn-gold glow-gold'
                      : 'bg-navy-600 text-gray-600 cursor-not-allowed'
                  }`}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M14 8L2 2L5.5 8L2 14L14 8Z" fill="currentColor"/>
                  </svg>
                </button>
              </div>
              <p className="text-gray-700 text-xs font-dm text-center mt-2">
                Enter للإرسال • Shift+Enter لسطر جديد • Atlas Ultra 2.0 مدرب على البيانات الجزائرية
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
      `}</style>
    </div>
  )
}
