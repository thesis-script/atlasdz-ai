'use client'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { teamMembers, roadmapItems } from '../../lib/mockData'

function TeamCard({ member }) {
  return (
    <div className={`atlas-card rounded-2xl p-6 group hover:border-gold/40 transition-all ${member.featured ? 'md:col-span-2 border-gold/20' : ''}`}>
      <div className={`flex ${member.featured ? 'flex-col sm:flex-row items-start' : 'flex-col items-start'} gap-5`}>
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <div className={`${member.featured ? 'w-20 h-20' : 'w-14 h-14'} rounded-2xl bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/20 flex items-center justify-center group-hover:border-gold/50 transition-all`}>
            <span className={`font-syne font-bold text-gold ${member.featured ? 'text-2xl' : 'text-lg'}`}>
              {member.initials}
            </span>
          </div>
          {member.featured && (
            <div className="absolute -top-2 -right-2 bg-gold text-navy-950 text-xs font-syne font-bold px-2 py-0.5 rounded-full">
              CEO
            </div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <h3 className={`font-syne font-bold text-white group-hover:text-gold transition-colors ${member.featured ? 'text-xl' : 'text-base'}`}>
                {member.name}
              </h3>
              <p className="text-gray-500 text-xs font-dm italic">{member.nameFr}</p>
            </div>
            <a href={member.linkedin} className="text-gray-600 hover:text-gold transition-colors text-xs font-dm border border-navy-600 hover:border-gold/30 px-2.5 py-1 rounded-lg">
              LinkedIn ↗
            </a>
          </div>

          <div className="mt-2 mb-3">
            <span className="text-gold text-sm font-syne font-semibold">{member.role}</span>
            <span className="text-gray-600 text-xs font-dm mr-2">— {member.roleFr}</span>
          </div>

          {member.featured && (
            <p className="text-gray-400 font-dm text-sm leading-relaxed mb-4">{member.bio}</p>
          )}

          <div className="flex gap-2 flex-wrap">
            {member.tags.map(tag => (
              <span key={tag} className="bg-navy-700 text-gray-500 text-xs px-2.5 py-1 rounded-full border border-navy-600 font-dm hover:text-gold hover:border-gold/30 transition-colors">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function RoadmapItem({ item, index }) {
  const statusStyles = {
    done: { dot: 'bg-gold border-gold', line: 'bg-gold', label: 'مكتمل', labelColor: 'text-gold', cardBorder: 'border-gold/20' },
    current: { dot: 'bg-teal border-teal animate-pulse', line: 'bg-teal', label: 'جاري', labelColor: 'text-teal', cardBorder: 'border-teal/30' },
    upcoming: { dot: 'bg-navy-600 border-navy-500', line: 'bg-navy-600', label: 'قادم', labelColor: 'text-gray-500', cardBorder: 'border-navy-600' },
  }
  const style = statusStyles[item.status]
  const isRight = index % 2 === 0

  return (
    <div className={`flex items-start gap-4 ${isRight ? '' : 'flex-row-reverse'} group`}>
      {/* Content */}
      <div className={`flex-1 ${isRight ? 'text-right' : 'text-left'}`}>
        <div className={`atlas-card rounded-2xl p-5 border ${style.cardBorder} hover:border-gold/40 transition-all`}>
          <div className={`flex items-center gap-2 mb-2 ${isRight ? 'flex-row-reverse' : ''}`}>
            <span className={`text-xs font-dm px-2 py-0.5 rounded-full border ${item.status === 'current' ? 'bg-teal/10 border-teal/30 text-teal' : item.status === 'done' ? 'bg-gold/10 border-gold/30 text-gold' : 'bg-navy-700 border-navy-600 text-gray-500'}`}>
              {style.label}
            </span>
            <span className="text-gray-500 text-xs font-dm font-semibold">{item.quarter}</span>
          </div>
          <h3 className="font-syne font-bold text-white text-base mb-2 group-hover:text-gold transition-colors">
            {item.title}
          </h3>
          <p className="text-gray-600 text-xs font-dm italic mb-3">{item.titleFr}</p>
          <ul className="space-y-1.5">
            {item.items.map((it, i) => (
              <li key={i} className={`flex items-center gap-2 text-gray-400 text-xs font-dm ${isRight ? 'flex-row-reverse' : ''}`}>
                <span className={`w-1 h-1 rounded-full flex-shrink-0 ${item.status === 'done' ? 'bg-gold' : item.status === 'current' ? 'bg-teal' : 'bg-gray-600'}`} />
                {it}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Dot */}
      <div className="flex flex-col items-center flex-shrink-0 pt-5">
        <div className={`w-4 h-4 rounded-full border-2 ${style.dot} z-10`} />
        {index < roadmapItems.length - 1 && (
          <div className={`w-0.5 h-16 mt-1 ${style.line} opacity-40`} />
        )}
      </div>

      {/* Spacer for alternating */}
      <div className="flex-1" />
    </div>
  )
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-navy-950">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 topo-lines opacity-30" />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201,168,76,0.07) 0%, transparent 70%)' }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-gold text-xs font-dm tracking-widest uppercase">حول AtlasDZ</span>
          </div>
          <h1 className="font-syne font-extrabold text-5xl sm:text-6xl text-white mb-6 leading-tight">
            نبني مستقبل
            <br />
            <span className="text-gold-gradient">الجزائر الرقمي</span>
          </h1>
          <p className="text-gray-400 font-dm text-lg leading-relaxed max-w-2xl mx-auto">
            AtlasDZ AI وُلدت من رؤية واضحة: الجزائر تستحق بنية تحتية رقمية سيادية تعكس هويتها وتخدم شعبها. نحن نبني ذلك، اليوم.
          </p>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              { icon: '🎯', title: 'رسالتنا', titleFr: 'Notre Mission', desc: 'ديمقراطية الذكاء الاصطناعي في الجزائر — جعل أحدث تقنيات الذكاء الاصطناعي متاحة لكل مؤسسة جزائرية', color: 'gold' },
              { icon: '🔭', title: 'رؤيتنا', titleFr: 'Notre Vision', desc: 'جزائر رقمية سيادية حيث كل قرار استراتيجي يُدعم بذكاء اصطناعي وطني موثوق وشفاف', color: 'teal' },
              { icon: '💎', title: 'قيمنا', titleFr: 'Nos Valeurs', desc: 'السيادة، الجودة، الشفافية، والمسؤولية — مبادئ راسخة في كل سطر كود نكتبه', color: 'gold' },
            ].map((item, i) => (
              <div key={i} className={`atlas-card rounded-2xl p-7 border-t-2 ${item.color === 'gold' ? 'border-gold/40' : 'border-teal/40'}`}>
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-syne font-bold text-white text-lg mb-1">{item.title}</h3>
                <p className="text-gray-600 text-xs font-dm italic mb-3">{item.titleFr}</p>
                <p className="text-gray-400 font-dm text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Founder spotlight */}
          <div className="mb-16">
            <div className="text-center mb-10">
              <h2 className="font-syne font-extrabold text-4xl text-white mb-2">
                المؤسس <span className="text-gold-gradient">والفريق</span>
              </h2>
              <p className="text-gray-500 font-dm">L'équipe derrière AtlasDZ AI</p>
            </div>

            <div className="grid md:grid-cols-4 gap-5">
              {teamMembers.map((member, i) => (
                <TeamCard key={i} member={member} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-800/20" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-teal/10 border border-teal/30 rounded-full px-4 py-1.5 mb-4">
              <span className="text-teal text-xs font-dm uppercase tracking-widest">خارطة الطريق</span>
            </div>
            <h2 className="font-syne font-extrabold text-4xl text-white mb-2">
              رحلة <span className="text-gold-gradient">AtlasDZ</span>
            </h2>
            <p className="text-gray-500 font-dm">Notre feuille de route</p>
          </div>

          <div className="space-y-4">
            {roadmapItems.map((item, i) => (
              <RoadmapItem key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="atlas-card rounded-3xl p-10 text-center relative overflow-hidden">
            <div className="absolute inset-0 topo-lines opacity-20" />
            <div className="relative z-10">
              <h2 className="font-syne font-extrabold text-3xl text-white mb-10">
                AtlasDZ <span className="text-gold-gradient">بالأرقام</span>
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { value: '2023', label: 'سنة التأسيس', sub: 'Fondée en' },
                  { value: '25+', label: 'عضو في الفريق', sub: "Membres de l'équipe" },
                  { value: '5', label: 'مدن جزائرية', sub: 'Villes algériennes' },
                  { value: '3', label: 'براءات اختراع', sub: 'Brevets déposés' },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="font-syne font-extrabold text-4xl text-gold-gradient mb-2">{item.value}</div>
                    <div className="text-white text-sm font-dm">{item.label}</div>
                    <div className="text-gray-600 text-xs font-dm italic mt-0.5">{item.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-syne font-extrabold text-3xl text-white mb-4">
            هل أنت مؤسسة أو حكومة؟
          </h2>
          <p className="text-gray-400 font-dm mb-8">
            نقدم حلولاً مخصصة للقطاع العام والمؤسسات الكبرى. تواصل معنا لجلسة تقديمية خاصة.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-gold px-10 py-4 rounded-xl font-syne font-bold text-lg">
              طلب عرض تقديمي
            </button>
            <button className="btn-ghost px-10 py-4 rounded-xl font-syne text-lg">
              تواصل مع المبيعات
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
