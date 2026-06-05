import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-navy-600 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="hexagon w-10 h-11 bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                <span className="text-navy-950 font-bold text-xs font-syne">AI</span>
              </div>
              <div>
                <div className="text-gold font-syne font-bold text-xl">AtlasDZ AI</div>
                <div className="text-gray-500 text-xs">منصة الذكاء الاصطناعي السيادي</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm font-dm leading-relaxed max-w-sm">
              AtlasDZ AI هي أول منصة جزائرية للذكاء الاصطناعي السيادي — نبني المستقبل الرقمي للجزائر بتقنيات متقدمة وبنية تحتية وطنية مستقلة.
            </p>
            <div className="flex gap-3 mt-6">
              {['X', 'LinkedIn', 'GitHub'].map(s => (
                <a key={s} href="#" className="w-9 h-9 rounded-lg border border-navy-600 flex items-center justify-center text-gray-500 hover:text-gold hover:border-gold/40 transition-colors text-xs font-syne">
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-syne font-semibold mb-4">المنصة</h4>
            <ul className="space-y-2">
              {[
                ['/', 'الرئيسية'],
                ['/chat', 'Atlas Chat'],
                ['/documents', 'تحليل الوثائق'],
                ['/dashboard', 'لوحة التحكم'],
                ['/api-docs', 'الواجهات البرمجية'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-gray-400 hover:text-gold text-sm transition-colors font-dm">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-syne font-semibold mb-4">الشركة</h4>
            <ul className="space-y-2">
              {[
                ['/about', 'حول المنصة'],
                ['#', 'شركاؤنا'],
                ['#', 'سياسة الخصوصية'],
                ['#', 'شروط الاستخدام'],
                ['#', 'تواصل معنا'],
              ].map(([href, label]) => (
                <li key={label}>
                  <Link href={href} className="text-gray-400 hover:text-gold text-sm transition-colors font-dm">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-navy-600 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm font-dm">
            © 2024 AtlasDZ AI SPA — الجزائر العاصمة. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-teal animate-pulse"></span>
            <span className="text-teal text-xs font-dm">جميع الأنظمة تعمل بشكل طبيعي</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
