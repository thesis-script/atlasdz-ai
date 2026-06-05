'use client'
import { useState, useRef } from 'react'
import Navbar from '../../components/Navbar'
import { documentAnalysisResult } from '../../lib/mockData'

const riskColors = {
  high: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', label: 'مخاطرة عالية' },
  medium: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400', label: 'مخاطرة متوسطة' },
  low: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400', label: 'ملاحظة' },
}

const entityColors = {
  'شخص': 'bg-purple-500/10 text-purple-300 border-purple-500/30',
  'منظمة': 'bg-blue-500/10 text-blue-300 border-blue-500/30',
  'تاريخ': 'bg-teal-500/10 text-teal-300 border-teal-500/30',
  'مبلغ مالي': 'bg-gold/10 text-gold border-gold/30',
  'موقع': 'bg-green-500/10 text-green-300 border-green-500/30',
  'رقم العقد': 'bg-gray-500/10 text-gray-300 border-gray-500/30',
}

function ProgressBar({ label, value, delay = 0 }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-gray-500 font-dm">
        <span>{label}</span>
        <span className="text-gold">{value}%</span>
      </div>
      <div className="h-1.5 bg-navy-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full"
          style={{
            width: `${value}%`,
            animation: `progressFill 1.2s ease ${delay}s forwards`,
            transformOrigin: 'left',
          }}
        />
      </div>
    </div>
  )
}

export default function DocumentsPage() {
  const [stage, setStage] = useState('upload') // upload | analyzing | results
  const [progress, setProgress] = useState(0)
  const [dragOver, setDragOver] = useState(false)
  const [fileName, setFileName] = useState('')
  const inputRef = useRef(null)

  const startAnalysis = (name) => {
    setFileName(name)
    setStage('analyzing')
    setProgress(0)
    const steps = [
      { p: 15, t: 400 },
      { p: 32, t: 900 },
      { p: 55, t: 1600 },
      { p: 71, t: 2400 },
      { p: 88, t: 3200 },
      { p: 100, t: 4000 },
    ]
    steps.forEach(({ p, t }) => {
      setTimeout(() => {
        setProgress(p)
        if (p === 100) setTimeout(() => setStage('results'), 500)
      }, t)
    })
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) startAnalysis(file.name)
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) startAnalysis(file.name)
  }

  const analysisSteps = [
    { label: 'استخراج النص من PDF', icon: '📄' },
    { label: 'تحليل اللغة والبنية', icon: '🔍' },
    { label: 'التعرف على الكيانات (NER)', icon: '🏷️' },
    { label: 'تقييم المخاطر القانونية', icon: '⚖️' },
    { label: 'توليد التقرير النهائي', icon: '📊' },
  ]

  return (
    <div className="min-h-screen bg-navy-950">
      <Navbar />
      <div className="pt-24 pb-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-teal/10 border border-teal/30 rounded-full px-4 py-1.5 mb-4">
            <span className="text-teal text-xs font-dm tracking-widest uppercase">Atlas Legal AI</span>
          </div>
          <h1 className="font-syne font-extrabold text-4xl sm:text-5xl text-white mb-4">
            تحليل{' '}
            <span className="text-gold-gradient">الوثائق</span>
          </h1>
          <p className="text-gray-400 font-dm max-w-xl mx-auto">
            ارفع وثائقك القانونية أو الإدارية واحصل على تحليل فوري — استخراج الكيانات، تقييم المخاطر، وتلخيص ذكي
          </p>
        </div>

        {/* UPLOAD STAGE */}
        {stage === 'upload' && (
          <div className="space-y-6">
            {/* Drop zone */}
            <div
              onDragOver={e => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
              className={`atlas-card rounded-3xl p-16 text-center cursor-pointer transition-all duration-300 border-2 border-dashed ${
                dragOver
                  ? 'border-gold bg-gold/5 glow-gold'
                  : 'border-navy-600 hover:border-gold/50 hover:bg-gold/3'
              }`}
            >
              <input ref={inputRef} type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
              <div className="text-6xl mb-6">📁</div>
              <h3 className="font-syne font-bold text-2xl text-white mb-3">
                {dragOver ? 'أفلت الملف هنا' : 'اسحب وأفلت الملف هنا'}
              </h3>
              <p className="text-gray-500 font-dm mb-6">أو انقر للاختيار من جهازك</p>
              <div className="flex justify-center gap-2 flex-wrap">
                {['PDF', 'DOCX', 'DOC', 'TXT'].map(fmt => (
                  <span key={fmt} className="bg-navy-700 text-gray-400 text-xs px-3 py-1 rounded-full border border-navy-600 font-dm">
                    {fmt}
                  </span>
                ))}
              </div>
              <p className="text-gray-700 text-xs font-dm mt-4">الحجم الأقصى: 50 ميغابايت</p>
            </div>

            {/* Sample buttons */}
            <div className="atlas-card rounded-2xl p-6">
              <h3 className="font-syne font-semibold text-white mb-4 text-sm">أو جرّب مثالاً:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { name: 'عقد شراكة تجارية', type: 'PDF • 24 صفحة', icon: '📋' },
                  { name: 'قرار إداري حكومي', type: 'PDF • 8 صفحات', icon: '🏛️' },
                  { name: 'عقد عمل موظف', type: 'DOCX • 12 صفحة', icon: '💼' },
                ].map(sample => (
                  <button
                    key={sample.name}
                    onClick={() => startAnalysis(sample.name + '.pdf')}
                    className="atlas-card rounded-xl p-4 text-right hover:border-gold/40 group transition-all flex items-center gap-3"
                  >
                    <span className="text-2xl">{sample.icon}</span>
                    <div>
                      <div className="text-white text-sm font-dm group-hover:text-gold transition-colors">{sample.name}</div>
                      <div className="text-gray-600 text-xs font-dm">{sample.type}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ANALYZING STAGE */}
        {stage === 'analyzing' && (
          <div className="max-w-xl mx-auto">
            <div className="atlas-card rounded-3xl p-10 text-center">
              {/* Animated hex spinner */}
              <div className="relative w-24 h-24 mx-auto mb-8">
                <div className="hexagon w-24 h-24 bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center animate-spin-slow">
                  <div className="hexagon w-16 h-16 bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                    <span className="text-navy-950 font-syne font-bold text-xl">AI</span>
                  </div>
                </div>
              </div>

              <h3 className="font-syne font-bold text-2xl text-white mb-2">جاري تحليل الوثيقة</h3>
              <p className="text-gray-500 font-dm text-sm mb-8">{fileName}</p>

              {/* Main progress bar */}
              <div className="mb-8">
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-gray-500 font-dm">التقدم الكلي</span>
                  <span className="text-gold font-syne font-bold">{progress}%</span>
                </div>
                <div className="h-3 bg-navy-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-gold-dark via-gold to-gold-light rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Steps */}
              <div className="space-y-3 text-right">
                {analysisSteps.map((step, i) => {
                  const stepProgress = (i + 1) * 20
                  const isDone = progress >= stepProgress
                  const isActive = progress >= stepProgress - 20 && !isDone
                  return (
                    <div key={i} className={`flex items-center gap-3 text-sm transition-all duration-500 ${isDone ? 'opacity-100' : isActive ? 'opacity-80' : 'opacity-30'}`}>
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 transition-all ${isDone ? 'bg-gold text-navy-950' : isActive ? 'bg-gold/20 text-gold' : 'bg-navy-700 text-gray-600'}`}>
                        {isDone ? '✓' : i + 1}
                      </span>
                      <span className="text-lg">{step.icon}</span>
                      <span className={`font-dm ${isDone ? 'text-white' : 'text-gray-500'}`}>{step.label}</span>
                      {isActive && <span className="text-gold text-xs animate-pulse font-dm">جاري...</span>}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* RESULTS STAGE */}
        {stage === 'results' && (
          <div className="space-y-6">
            {/* Result header */}
            <div className="atlas-card rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-2xl">📄</div>
                <div>
                  <h3 className="font-syne font-bold text-white">{documentAnalysisResult.filename}</h3>
                  <div className="flex gap-3 flex-wrap mt-1">
                    {[
                      `${documentAnalysisResult.pages} صفحة`,
                      documentAnalysisResult.language,
                      documentAnalysisResult.processingTime,
                    ].map(item => (
                      <span key={item} className="text-gray-500 text-xs font-dm">{item}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="btn-ghost px-4 py-2 rounded-lg text-sm">تحميل التقرير</button>
                <button onClick={() => setStage('upload')} className="btn-gold px-4 py-2 rounded-lg text-sm">
                  تحليل وثيقة جديدة
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Entities */}
              <div className="atlas-card rounded-2xl p-6">
                <h3 className="font-syne font-bold text-white mb-5 flex items-center gap-2">
                  <span className="text-teal">🏷️</span> الكيانات المستخرجة
                  <span className="bg-teal/10 text-teal text-xs px-2 py-0.5 rounded-full font-dm border border-teal/20 mr-auto">
                    {documentAnalysisResult.entities.length} كيانات
                  </span>
                </h3>
                <div className="space-y-3">
                  {documentAnalysisResult.entities.map((entity, i) => (
                    <div key={i} className="flex items-center justify-between gap-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full border font-dm flex-shrink-0 ${entityColors[entity.type] || 'bg-gray-500/10 text-gray-400 border-gray-500/30'}`}>
                        {entity.type}
                      </span>
                      <span className="text-white text-sm font-dm flex-1 text-right">{entity.value}</span>
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <div className="w-16 h-1 bg-navy-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gold rounded-full"
                            style={{ width: `${entity.confidence}%` }}
                          />
                        </div>
                        <span className="text-gold text-xs font-dm w-7 text-left">{entity.confidence}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risks */}
              <div className="atlas-card rounded-2xl p-6">
                <h3 className="font-syne font-bold text-white mb-5 flex items-center gap-2">
                  <span>⚖️</span> تقييم المخاطر القانونية
                  <span className="bg-red-500/10 text-red-400 text-xs px-2 py-0.5 rounded-full font-dm border border-red-500/20 mr-auto">
                    {documentAnalysisResult.risks.length} ملاحظات
                  </span>
                </h3>
                <div className="space-y-4">
                  {documentAnalysisResult.risks.map((risk, i) => {
                    const style = riskColors[risk.level]
                    return (
                      <div key={i} className={`${style.bg} border ${style.border} rounded-xl p-4`}>
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`${style.text} text-xs font-dm font-semibold border ${style.border} px-2 py-0.5 rounded-full`}>
                            {style.label}
                          </span>
                          <span className={`${style.text} font-syne font-semibold text-sm`}>{risk.label}</span>
                        </div>
                        <p className="text-gray-400 text-xs font-dm leading-relaxed">{risk.desc}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="atlas-card rounded-2xl p-6">
              <h3 className="font-syne font-bold text-white mb-4 flex items-center gap-2">
                <span>📝</span> الملخص التنفيذي
              </h3>
              <p className="text-gray-300 font-dm leading-relaxed text-sm border-r-2 border-gold/40 pr-4">
                {documentAnalysisResult.summary}
              </p>
              <div className="mt-4 pt-4 border-t border-navy-600">
                <ProgressBar label="دقة الاستخراج الكلية" value={97} />
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes progressFill {
          from { width: 0%; }
          to { width: var(--target-width, 100%); }
        }
      `}</style>
    </div>
  )
}
