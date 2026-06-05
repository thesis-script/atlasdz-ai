'use client'
import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import HexagonLogo from '../components/HexagonLogo'
import { platformStats, features } from '../lib/mockData'
import Link from 'next/link'

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const num = parseFloat(target.replace(/,/g, '').replace('M', '').replace('%', '').replace('+', ''))
    const isDecimal = target.includes('.')
    const duration = 1800
    const steps = 60
    const increment = num / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= num) {
        current = num
        clearInterval(timer)
      }
      if (isDecimal) setCount(current.toFixed(1))
      else if (target.includes(',')) setCount(Math.floor(current).toLocaleString())
      else setCount(Math.floor(current))
    }, duration / steps)
    return () => clearInterval(timer)
  }, [target])
  return <>{count}{target.includes('M') ? 'M' : ''}{suffix}</>
}

// Decorative hex grid background
function HexGrid() {
  const hexes = Array.from({ length: 20 }, (_, i) => ({
    x: (i % 5) * 22 + (Math.floor(i / 5) % 2) * 11,
    y: Math.floor(i / 5) * 19,
    opacity: 0.03 + Math.random() * 0.06,
    delay: i * 0.1,
  }))
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute top-0 right-0 w-full h-full opacity-40" viewBox="0 0 110 76" preserveAspectRatio="xMidYMid slice">
        {hexes.map((h, i) => (
          <polygon
            key={i}
            points="6,0 12,3.5 12,10.5 6,14 0,10.5 0,3.5"
            transform={`translate(${h.x}, ${h.y})`}
            fill="none"
            stroke="#C9A84C"
            strokeWidth="0.3"
            opacity={h.opacity}
          />
        ))}
      </svg>
    </div>
  )
}

export default function HomePage() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="min-h-screen bg-navy-950">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background layers */}
        <div className="absolute inset-0 topo-lines opacity-60" />
        <HexGrid />
        {/* Radial gradient spotlight */}
        <div className="absolute inset-0 bg-radial-gradient pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(201,168,76,0.06) 0%, transparent 70%)' }} />
        {/* Large decorative hexagons */}
        <div className="absolute -top-20 -left-20 w-80 h-80 hexagon bg-gold/5 blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 hexagon bg-teal/5 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-navy-800 border border-gold/30 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
              <span className="text-gold text-xs font-dm tracking-widest uppercase">أول منصة ذكاء اصطناعي سيادي جزائري</span>
            </div>

            {/* Animated logo */}
            <div className="flex justify-center mb-8">
              <HexagonLogo size={140} animated />
            </div>

            {/* Main tagline */}
            <h1 className="font-syne font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight mb-6">
              <span className="text-gold-gradient">الذكاء الاصطناعي</span>
              <br />
              <span className="text-white">السيادي الجزائري</span>
            </h1>

            <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-4 font-dm leading-relaxed">
              منصة AtlasDZ — نماذج لغوية ضخمة مدربة على البيانات الجزائرية
              <br className="hidden sm:block" />
              لخدمة المؤسسات، الحكومة، والقطاع الخاص
            </p>
            <p className="text-gray-600 text-base max-w-xl mx-auto mb-10 font-dm italic">
              L'IA souveraine au service de la transformation numérique algérienne
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/chat" className="btn-gold px-8 py-4 rounded-xl text-base font-syne font-bold w-full sm:w-auto text-center">
                ابدأ مع Atlas Chat ←
              </Link>
              <Link href="/api-docs" className="btn-ghost px-8 py-4 rounded-xl text-base w-full sm:w-auto text-center">
                استكشف الواجهات البرمجية
              </Link>
            </div>

            {/* Trusted by */}
            <div className="mt-16 pt-8 border-t border-navy-600">
              <p className="text-gray-600 text-xs font-dm tracking-widest uppercase mb-6">موثوق به من قِبل</p>
              <div className="flex flex-wrap items-center justify-center gap-8">
                {['Sonatrach', 'BNA Bank', 'Djezzy', 'AADL', 'Ooredoo DZ', 'ENIE'].map(name => (
                  <span key={name} className="text-gray-600 font-syne font-semibold text-sm hover:text-gold transition-colors">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-gray-500 text-xs font-dm">اسحب للأسفل</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-navy-800/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {platformStats.map((stat, i) => (
              <div
                key={i}
                className="atlas-card rounded-2xl p-6 text-center group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-4xl sm:text-5xl font-syne font-extrabold text-gold-gradient mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-gray-400 text-sm font-dm">{stat.label}</div>
                <div className="text-gray-600 text-xs font-dm mt-1 italic">{stat.labelFr}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-teal/10 border border-teal/30 rounded-full px-4 py-1.5 mb-4">
              <span className="text-teal text-xs font-dm tracking-widest uppercase">قدراتنا</span>
            </div>
            <h2 className="font-syne font-extrabold text-4xl sm:text-5xl text-white mb-4">
              بنية تحتية{' '}
              <span className="text-gold-gradient">ذكاء اصطناعي</span>
              {' '}متكاملة
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto font-dm leading-relaxed">
              من النماذج اللغوية إلى تحليل الوثائق، AtlasDZ يقدم منظومة متكاملة من حلول الذكاء الاصطناعي المصممة خصيصاً للسياق الجزائري
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <div
                key={i}
                className="atlas-card rounded-2xl p-7 group relative overflow-hidden"
              >
                {/* Decorative hex bg */}
                <div className={`absolute -top-4 -right-4 w-24 h-24 hexagon ${feat.color === 'gold' ? 'bg-gold/5' : 'bg-teal/5'} transition-all group-hover:opacity-100`} />

                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5 ${feat.color === 'gold' ? 'bg-gold/10' : 'bg-teal/10'}`}>
                    {feat.icon}
                  </div>
                  <h3 className="font-syne font-bold text-xl text-white mb-2 group-hover:text-gold transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-gray-600 font-dm italic mb-3">{feat.titleFr}</p>
                  <p className="text-gray-400 text-sm font-dm leading-relaxed">{feat.desc}</p>
                </div>

                <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${feat.color === 'gold' ? 'bg-gold/0 group-hover:bg-gold/40' : 'bg-teal/0 group-hover:bg-teal/40'} transition-all duration-300`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ARCHITECTURE CALLOUT ── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-800/40" />
        <div className="absolute inset-0 topo-lines opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-syne font-extrabold text-4xl text-white mb-6 leading-tight">
                سيادة كاملة
                <br />
                <span className="text-gold-gradient">على بياناتك</span>
              </h2>
              <p className="text-gray-400 font-dm leading-relaxed mb-8">
                بياناتك تعالج وتُخزن داخل مراكز البيانات الجزائرية فقط. لا تشارك مع أي طرف خارجي. بنيتنا التحتية مصممة لتلبية أعلى معايير الأمن السيبراني والسيادة الرقمية.
              </p>
              <div className="space-y-4">
                {[
                  { icon: '🏗️', text: 'مراكز بيانات في الجزائر العاصمة ووهران', sub: 'Datacenters souverains' },
                  { icon: '🔐', text: 'تشفير AES-256 لجميع البيانات', sub: 'Chiffrement de bout en bout' },
                  { icon: '⚖️', text: 'متوافق مع قوانين حماية البيانات الجزائرية', sub: 'Conformité PDPC Algérie' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-xl mt-0.5">{item.icon}</span>
                    <div>
                      <p className="text-white text-sm font-dm">{item.text}</p>
                      <p className="text-gray-600 text-xs font-dm italic">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual diagram */}
            <div className="relative">
              <div className="atlas-card rounded-2xl p-8 text-center">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {['🏢 مؤسسات', '🏛️ حكومة', '🏦 بنوك'].map(item => (
                    <div key={item} className="bg-navy-700 rounded-xl p-3 text-xs font-dm text-gray-300 border border-navy-600">
                      {item}
                    </div>
                  ))}
                </div>
                {/* Arrow */}
                <div className="flex justify-center mb-4">
                  <div className="w-px h-8 bg-gradient-to-b from-gold/60 to-gold/20" />
                </div>
                {/* Atlas core */}
                <div className="bg-gold/10 border border-gold/30 rounded-2xl p-5 mb-4">
                  <div className="text-gold font-syne font-bold text-lg">Atlas AI Core</div>
                  <div className="text-gray-500 text-xs font-dm">70B Parameters • Multilingual</div>
                </div>
                <div className="flex justify-center mb-4">
                  <div className="w-px h-8 bg-gradient-to-b from-teal/60 to-teal/20" />
                </div>
                {/* Infrastructure */}
                <div className="bg-teal/5 border border-teal/20 rounded-xl p-4">
                  <div className="text-teal font-syne font-semibold text-sm">🇩🇿 بنية تحتية جزائرية 100%</div>
                  <div className="text-gray-500 text-xs font-dm mt-1">Alger • Oran • Constantine</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="atlas-card rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 topo-lines opacity-20" />
            <div className="absolute -top-20 -right-20 w-80 h-80 hexagon bg-gold/5 blur-3xl" />
            <div className="relative z-10">
              <h2 className="font-syne font-extrabold text-4xl sm:text-5xl text-white mb-4">
                ابدأ رحلتك مع{' '}
                <span className="text-gold-gradient">AtlasDZ</span>
              </h2>
              <p className="text-gray-400 font-dm mb-8 text-lg">
                انضم إلى أكثر من 12,000 مستخدم يبنون المستقبل الرقمي للجزائر
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/chat" className="btn-gold px-10 py-4 rounded-xl font-syne font-bold text-lg w-full sm:w-auto text-center">
                  ابدأ مجاناً اليوم
                </Link>
                <Link href="/about" className="btn-ghost px-10 py-4 rounded-xl font-syne text-lg w-full sm:w-auto text-center">
                  تعرف على فريقنا
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
