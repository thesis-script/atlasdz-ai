'use client'
import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar'
import { gpuMetrics, activeModels, activityFeed, usageStats } from '../../lib/mockData'

function GPUBar({ gpu, index }) {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setWidth(gpu.usage), 300 + index * 150)
    return () => clearTimeout(t)
  }, [gpu.usage, index])

  const color = gpu.usage > 85 ? '#EF4444' : gpu.usage > 60 ? '#C9A84C' : '#0ABFA3'
  const statusColors = { active: 'text-teal', critical: 'text-red-400', idle: 'text-gray-500' }

  return (
    <div className="atlas-card rounded-xl p-4 hover:border-gold/30 transition-all">
      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-white text-sm font-syne font-semibold">{gpu.name}</span>
          <span className="text-gray-600 text-xs font-dm mr-2">({gpu.id})</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-gray-500 text-xs font-dm">{gpu.vram} VRAM</span>
          <span className="text-gray-500 text-xs font-dm">{gpu.temp}°C</span>
          <span className={`text-xs font-dm ${statusColors[gpu.status]}`}>●</span>
        </div>
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-gray-600 font-dm">استخدام GPU</span>
          <span style={{ color }} className="font-syne font-bold">{gpu.usage}%</span>
        </div>
        <div className="h-2 bg-navy-700 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${width}%`, backgroundColor: color, boxShadow: `0 0 8px ${color}66` }}
          />
        </div>
      </div>
    </div>
  )
}

function StatCard({ stat, index }) {
  return (
    <div
      className="atlas-card rounded-2xl p-6 hover:border-gold/30 transition-all"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-gray-500 text-sm font-dm">{stat.label}</span>
        <span className={`text-xs font-dm px-2 py-0.5 rounded-full border ${
          stat.up ? 'text-teal bg-teal/10 border-teal/20' : 'text-red-400 bg-red-400/10 border-red-400/20'
        }`}>
          {stat.change}
        </span>
      </div>
      <div className="text-3xl font-syne font-extrabold text-gold-gradient">{stat.value}</div>
    </div>
  )
}

const activityTypeStyles = {
  api: { bg: 'bg-gold/10', text: 'text-gold', label: 'API' },
  doc: { bg: 'bg-teal/10', text: 'text-teal', label: 'DOC' },
  chat: { bg: 'bg-purple-500/10', text: 'text-purple-400', label: 'CHAT' },
}

export default function DashboardPage() {
  const [liveTime, setLiveTime] = useState('')
  const [feed, setFeed] = useState(activityFeed)

  useEffect(() => {
    const updateTime = () => {
      setLiveTime(new Date().toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  // Simulate live feed updates
  useEffect(() => {
    const events = [
      { event: 'طلب تضمين جديد — Atlas Embed', type: 'api', user: 'CAAR' },
      { event: 'تحليل وثيقة — Atlas Legal', type: 'doc', user: 'BAD Bank' },
      { event: 'جلسة دردشة — Atlas Ultra', type: 'chat', user: 'SPA Algérie' },
      { event: 'استدعاء NER API — Atlas Pro', type: 'api', user: 'ANSEJ' },
    ]
    const timer = setInterval(() => {
      const now = new Date()
      const timeStr = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`
      const evt = events[Math.floor(Math.random() * events.length)]
      setFeed(prev => [{ ...evt, time: timeStr }, ...prev.slice(0, 9)])
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-navy-950">
      <Navbar />
      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="font-syne font-extrabold text-3xl text-white">لوحة التحكم</h1>
            <p className="text-gray-500 font-dm text-sm mt-1">مراقبة الأداء والموارد في الوقت الفعلي</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-teal/10 border border-teal/20 rounded-lg px-3 py-2">
              <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
              <span className="text-teal text-sm font-dm font-mono">{liveTime}</span>
            </div>
            <button className="btn-ghost px-4 py-2 rounded-lg text-sm">تصدير التقرير</button>
            <button className="btn-gold px-4 py-2 rounded-lg text-sm">تحديث</button>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {usageStats.map((stat, i) => (
            <StatCard key={i} stat={stat} index={i} />
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* GPU Metrics — 2 cols */}
          <div className="lg:col-span-2">
            <div className="atlas-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-syne font-bold text-xl text-white flex items-center gap-2">
                  <span className="text-gold">⚡</span> مراقبة وحدات GPU
                </h2>
                <span className="text-gray-600 text-xs font-dm">تحديث كل 5 ثوانٍ</span>
              </div>
              <div className="grid gap-3">
                {gpuMetrics.map((gpu, i) => (
                  <GPUBar key={gpu.id} gpu={gpu} index={i} />
                ))}
              </div>
            </div>
          </div>

          {/* Live Activity Feed */}
          <div className="atlas-card rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-syne font-bold text-xl text-white flex items-center gap-2">
                <span className="text-teal">🔴</span> النشاط الحي
              </h2>
              <span className="flex items-center gap-1.5 text-teal text-xs font-dm">
                <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
                مباشر
              </span>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2 max-h-80">
              {feed.map((item, i) => {
                const style = activityTypeStyles[item.type]
                return (
                  <div
                    key={i}
                    className={`flex items-start gap-2.5 p-2.5 rounded-lg bg-navy-700/50 border border-navy-600 transition-all ${i === 0 ? 'border-gold/20 bg-gold/3' : ''}`}
                    style={{ animation: i === 0 ? 'fadeInUp 0.3s ease' : undefined }}
                  >
                    <span className={`flex-shrink-0 text-xs px-1.5 py-0.5 rounded font-dm font-semibold ${style.bg} ${style.text}`}>
                      {style.label}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-300 text-xs font-dm truncate">{item.event}</p>
                      <div className="flex items-center justify-between mt-0.5">
                        <span className="text-gray-600 text-xs font-dm">{item.user}</span>
                        <span className="text-gray-700 text-xs font-mono ltr">{item.time}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Active Models Table */}
        <div className="atlas-card rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-navy-600 flex items-center justify-between">
            <h2 className="font-syne font-bold text-xl text-white flex items-center gap-2">
              <span className="text-gold">🧠</span> النماذج النشطة
            </h2>
            <span className="text-gray-500 text-sm font-dm">
              {activeModels.filter(m => m.status === 'online').length} من {activeModels.length} نماذج تعمل
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-navy-600">
                  {['النموذج', 'الطلبات اليومية', 'زمن الاستجابة', 'الحمل', 'الحالة'].map(h => (
                    <th key={h} className="text-right px-6 py-3 text-gray-500 text-xs font-dm font-normal">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activeModels.map((model, i) => (
                  <tr key={i} className="border-b border-navy-700/50 hover:bg-navy-800/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 hexagon bg-gold/10 flex items-center justify-center text-xs text-gold font-syne font-bold flex-shrink-0">
                          {model.name.charAt(0)}
                        </div>
                        <span className="text-white text-sm font-syne font-semibold group-hover:text-gold transition-colors">
                          {model.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-300 text-sm font-dm ltr text-left">{model.requests}</td>
                    <td className="px-6 py-4 text-gray-300 text-sm font-dm ltr text-left">{model.latency}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-navy-700 rounded-full overflow-hidden w-20">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${model.load}%`,
                              backgroundColor: model.load > 80 ? '#EF4444' : '#C9A84C',
                            }}
                          />
                        </div>
                        <span className="text-gray-400 text-xs font-dm">{model.load}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-dm px-3 py-1 rounded-full border ${
                        model.status === 'online'
                          ? 'bg-teal/10 text-teal border-teal/20'
                          : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                      }`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                        {model.status === 'online' ? 'يعمل' : 'صيانة'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
