'use client'
import { useState } from 'react'
import Navbar from '../../components/Navbar'
import { apiEndpoints } from '../../lib/mockData'

const methodColors = {
  POST: 'bg-green-500/10 text-green-400 border-green-500/30',
  GET: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  DELETE: 'bg-red-500/10 text-red-400 border-red-500/30',
}

function CodeBlock({ code, language = 'bash' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  // Simple syntax highlighting
  const highlighted = code
    .replace(/(curl|POST|GET)/g, '<span style="color:#C9A84C;font-weight:600">$1</span>')
    .replace(/(".*?")/g, '<span style="color:#0ABFA3">$1</span>')
    .replace(/(https?:\/\/[^\s\\"]+)/g, '<span style="color:#7DD3FC">$1</span>')
    .replace(/(-H|-X|-d|-F)/g, '<span style="color:#A78BFA">$1</span>')
    .replace(/(Authorization|Content-Type)/g, '<span style="color:#FCA5A5">$1</span>')
    .replace(/(\$[A-Z_]+)/g, '<span style="color:#FDE68A">$1</span>')
    .replace(/(true|false|null)/g, '<span style="color:#FB923C">$1</span>')
    .replace(/(\b\d+\b)/g, '<span style="color:#86EFAC">$1</span>')

  return (
    <div className="relative group">
      <div className="code-block rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 bg-navy-900 border-b border-navy-600">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/60" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <span className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          <span className="text-gray-600 text-xs font-dm">{language}</span>
          <button
            onClick={handleCopy}
            className={`text-xs font-dm px-3 py-1 rounded-lg border transition-all ${
              copied
                ? 'bg-teal/10 text-teal border-teal/30'
                : 'bg-navy-700 text-gray-500 border-navy-600 hover:text-gold hover:border-gold/30'
            }`}
          >
            {copied ? '✓ تم النسخ' : 'نسخ'}
          </button>
        </div>
        <pre className="p-5 text-sm overflow-x-auto leading-relaxed">
          <code
            className="text-gray-300 font-mono text-xs"
            dangerouslySetInnerHTML={{ __html: highlighted }}
          />
        </pre>
      </div>
    </div>
  )
}

export default function ApiDocsPage() {
  const [activeEndpoint, setActiveEndpoint] = useState(apiEndpoints[0])
  const [showResponse, setShowResponse] = useState(false)

  return (
    <div className="min-h-screen bg-navy-950 flex flex-col">
      <Navbar />
      <div className="flex-1 flex pt-16">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-72 border-l border-navy-600 bg-navy-900 fixed top-16 bottom-0 right-0 overflow-y-auto">
          <div className="p-5 border-b border-navy-600">
            <h2 className="font-syne font-bold text-white text-lg">الواجهات البرمجية</h2>
            <p className="text-gray-500 text-xs font-dm mt-1">Atlas API v1.0</p>
          </div>

          {/* Base URL */}
          <div className="p-4 border-b border-navy-600">
            <p className="text-gray-600 text-xs font-dm mb-1.5">Base URL</p>
            <code className="text-teal text-xs font-mono bg-navy-800 px-3 py-1.5 rounded-lg block ltr overflow-x-auto">
              https://api.atlasdz.ai
            </code>
          </div>

          {/* Auth */}
          <div className="p-4 border-b border-navy-600">
            <p className="text-gray-600 text-xs font-dm mb-2">المصادقة</p>
            <div className="bg-navy-800 rounded-lg p-3 border border-navy-600">
              <p className="text-gray-400 text-xs font-dm mb-1">Header</p>
              <code className="text-gold text-xs font-mono ltr block">Authorization: Bearer &lt;KEY&gt;</code>
            </div>
          </div>

          {/* Endpoints list */}
          <div className="p-4 flex-1">
            <p className="text-gray-600 text-xs font-dm mb-3 uppercase tracking-wider">Endpoints</p>
            <div className="space-y-1">
              {apiEndpoints.map(ep => (
                <button
                  key={ep.id}
                  onClick={() => { setActiveEndpoint(ep); setShowResponse(false) }}
                  className={`w-full text-right px-3 py-3 rounded-xl transition-all group ${
                    activeEndpoint.id === ep.id
                      ? 'bg-gold/10 border border-gold/30'
                      : 'hover:bg-navy-800 border border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className={`text-xs font-dm font-semibold px-2 py-0.5 rounded border ${methodColors[ep.method]}`}>
                      {ep.method}
                    </span>
                    <span className={`text-sm font-syne font-semibold ${activeEndpoint.id === ep.id ? 'text-gold' : 'text-white group-hover:text-gold'} transition-colors`}>
                      {ep.nameAr}
                    </span>
                  </div>
                  <code className={`text-xs font-mono ltr block text-left ${activeEndpoint.id === ep.id ? 'text-gray-400' : 'text-gray-600'}`}>
                    {ep.endpoint}
                  </code>
                </button>
              ))}
            </div>
          </div>

          {/* API Key button */}
          <div className="p-4 border-t border-navy-600">
            <button className="btn-gold w-full py-2.5 rounded-xl text-sm font-syne font-bold">
              احصل على مفتاح API
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 md:ml-0 md:mr-72 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
            {/* Endpoint header */}
            <div className="mb-8">
              <div className="flex items-start gap-4 flex-wrap mb-4">
                <span className={`text-sm font-dm font-bold px-3 py-1.5 rounded-lg border ${methodColors[activeEndpoint.method]}`}>
                  {activeEndpoint.method}
                </span>
                <div>
                  <h1 className="font-syne font-extrabold text-2xl text-white">{activeEndpoint.nameAr}</h1>
                  <p className="text-gray-500 text-sm font-dm italic mt-0.5">{activeEndpoint.name}</p>
                </div>
              </div>
              <code className="block bg-navy-800 border border-navy-600 text-teal text-sm font-mono px-4 py-3 rounded-xl ltr mb-4">
                {activeEndpoint.endpoint}
              </code>
              <p className="text-gray-400 font-dm text-sm leading-relaxed">
                {activeEndpoint.desc}
              </p>
            </div>

            {/* Rate limit badge */}
            <div className="flex gap-3 flex-wrap mb-8">
              <span className="bg-navy-800 border border-navy-600 text-gray-400 text-xs px-3 py-1.5 rounded-full font-dm">
                ⏱️ Rate limit: 1000 req/min
              </span>
              <span className="bg-navy-800 border border-navy-600 text-gray-400 text-xs px-3 py-1.5 rounded-full font-dm">
                📦 Max payload: 10MB
              </span>
              <span className="bg-teal/10 border border-teal/20 text-teal text-xs px-3 py-1.5 rounded-full font-dm">
                ✓ TLS 1.3 مشفر
              </span>
            </div>

            {/* Request */}
            <div className="mb-6">
              <h3 className="font-syne font-bold text-white text-lg mb-3 flex items-center gap-2">
                <span className="text-gold">↑</span> مثال الطلب
              </h3>
              <CodeBlock code={activeEndpoint.code} language="bash" />
            </div>

            {/* Response toggle */}
            <div className="mb-8">
              <button
                onClick={() => setShowResponse(!showResponse)}
                className="flex items-center gap-2 font-syne font-bold text-white text-lg mb-3 hover:text-gold transition-colors group"
              >
                <span className="text-teal">↓</span> مثال الاستجابة
                <span className={`text-gray-500 text-sm transition-transform ${showResponse ? 'rotate-180' : ''}`}>▾</span>
              </button>
              {showResponse && (
                <div style={{ animation: 'fadeInUp 0.3s ease' }}>
                  <CodeBlock code={activeEndpoint.response} language="json" />
                </div>
              )}
              {!showResponse && (
                <button
                  onClick={() => setShowResponse(true)}
                  className="w-full atlas-card rounded-xl p-4 text-center text-gray-600 hover:text-gold hover:border-gold/30 transition-all text-sm font-dm border-dashed"
                >
                  انقر لعرض مثال الاستجابة →
                </button>
              )}
            </div>

            {/* Mobile endpoint list */}
            <div className="md:hidden">
              <h3 className="font-syne font-bold text-white text-lg mb-4">Endpoints أخرى</h3>
              <div className="grid gap-3">
                {apiEndpoints.filter(e => e.id !== activeEndpoint.id).map(ep => (
                  <button
                    key={ep.id}
                    onClick={() => { setActiveEndpoint(ep); setShowResponse(false); window.scrollTo(0, 0) }}
                    className="atlas-card rounded-xl p-4 text-right hover:border-gold/30 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs px-2 py-0.5 rounded border font-dm ${methodColors[ep.method]}`}>{ep.method}</span>
                      <span className="text-white font-syne font-semibold text-sm">{ep.nameAr}</span>
                    </div>
                    <code className="text-gray-600 text-xs font-mono ltr block text-left mt-1">{ep.endpoint}</code>
                  </button>
                ))}
              </div>
            </div>

            {/* SDKs */}
            <div className="atlas-card rounded-2xl p-6 mt-8">
              <h3 className="font-syne font-bold text-white text-lg mb-4">مكتبات SDK الرسمية</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { lang: 'Python', icon: '🐍', badge: 'v1.2.0' },
                  { lang: 'JavaScript', icon: '⚡', badge: 'v1.1.0' },
                  { lang: 'Java', icon: '☕', badge: 'قريباً' },
                  { lang: 'Go', icon: '🐹', badge: 'قريباً' },
                ].map(sdk => (
                  <div key={sdk.lang} className="bg-navy-700 rounded-xl p-4 text-center border border-navy-600 hover:border-gold/30 transition-all cursor-pointer group">
                    <div className="text-2xl mb-2">{sdk.icon}</div>
                    <div className="text-white text-sm font-syne font-semibold group-hover:text-gold transition-colors">{sdk.lang}</div>
                    <div className="text-gray-600 text-xs font-dm mt-0.5">{sdk.badge}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
