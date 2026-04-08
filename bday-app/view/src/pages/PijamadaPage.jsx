import { useState, useEffect, useRef, useCallback } from 'react'
import html2canvas from 'html2canvas'
import { useNavigate, useLocation } from 'react-router-dom'
import SideNavBar from '../components/SideNavBar'
import Footer from '../components/Footer'
import MiniCalendar, { formatDate } from '../components/MiniCalendar'
import { useRequireDiscovery } from '../context/DiscoveryContext'
import { useSession } from '../context/SessionContext'
import { getPijamada, updatePijamada } from '../service/pijamadaService'
import t from '../locales/es.json'

const CATEGORIES = t.pijamadaPage.categories

function initSelections() {
  const init = {}
  CATEGORIES.forEach(c => { init[c.id] = [] })
  return init
}

function formatTime(timeStr) {
  if (!timeStr) return null
  const [h, m] = timeStr.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${m.toString().padStart(2, '0')} ${period}`
}

// ─── Date Card ────────────────────────────────────────────────────────────────
function DateCard({ selectedDate, onSelectDate, selectedTime, onSelectTime, isActive }) {
  const cat = CATEGORIES.find(c => c.isCalendar)
  return (
    <div className={`min-h-screen w-full flex flex-col items-center justify-center px-6 py-16 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0 pointer-events-none absolute inset-0'}`}>
      <div className="w-full max-w-sm mx-auto flex flex-col items-center">
        <span className="text-6xl md:text-7xl mb-6 animate-[fadeUp_0.5s_ease-out]">{cat.icon}</span>
        <h2 className="font-headline text-4xl md:text-5xl font-black italic tracking-tight text-on-background text-center mb-2 animate-[fadeUp_0.5s_ease-out_0.1s_both]">{cat.title}</h2>
        <p className="font-body text-base italic text-on-surface-variant mb-10 animate-[fadeUp_0.5s_ease-out_0.15s_both]">{cat.subtitle}</p>

        {/* Calendar */}
        <div className="w-full bg-surface-container border border-outline-variant/20 p-6 animate-[fadeUp_0.4s_ease-out_0.2s_both]">
          <MiniCalendar onSelect={onSelectDate} selected={selectedDate} />
        </div>

        {/* Date confirmation */}
        {selectedDate && (
          <p className="mt-5 font-body text-base italic text-primary text-center capitalize animate-[fadeUp_0.3s_ease-out]">
            {formatDate(selectedDate)}
          </p>
        )}

        {/* Time picker — appears after date is selected */}
        {selectedDate && (
          <div className="w-full mt-6 animate-[fadeUp_0.4s_ease-out]">
            <p className="font-label text-[11px] uppercase tracking-[0.3em] text-outline mb-3 text-center">
              {t.pijamadaPage.timeQuestion}
            </p>
            <div className="relative">
              <input
                type="time"
                value={selectedTime || ''}
                onChange={e => onSelectTime(e.target.value || null)}
                className="w-full bg-surface-container border-2 border-outline-variant/30 px-5 py-4 font-headline text-2xl font-black tracking-tight text-on-background text-center focus:outline-none focus:border-primary transition-colors min-h-[64px] appearance-none cursor-pointer"
              />
              {selectedTime && (
                <p className="mt-3 font-body text-lg italic text-primary text-center animate-[fadeUp_0.3s_ease-out]">
                  {formatTime(selectedTime)}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Category Card ────────────────────────────────────────────────────────────
function CategoryCard({ category, selections, onToggle, isActive }) {
  const selected = selections[category.id] || []
  return (
    <div className={`min-h-screen w-full flex flex-col items-center justify-center px-6 py-16 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0 pointer-events-none absolute inset-0'}`}>
      <div className="w-full max-w-lg mx-auto flex flex-col items-center">
        <span className="text-6xl md:text-7xl mb-6 animate-[fadeUp_0.5s_ease-out]">{category.icon}</span>
        <h2 className="font-headline text-4xl md:text-5xl font-black italic tracking-tight text-on-background text-center mb-2 animate-[fadeUp_0.5s_ease-out_0.1s_both]">{category.title}</h2>
        <p className="font-body text-base italic text-on-surface-variant mb-10 animate-[fadeUp_0.5s_ease-out_0.15s_both]">{category.subtitle}</p>
        <div className="grid grid-cols-2 gap-4 w-full">
          {category.options.map((option, i) => {
            const isSelected = selected.includes(option.id)
            return (
              <button
                key={option.id}
                onClick={() => onToggle(category.id, option.id)}
                className={`relative flex flex-col items-center gap-3 p-6 md:p-8 border-2 transition-all duration-300 min-h-[120px] justify-center ${isSelected ? 'border-primary bg-primary-container shadow-lg scale-[1.02]' : 'border-outline-variant/30 bg-surface-container hover:border-outline-variant hover:shadow-md'}`}
                style={{ animationDelay: `${0.2 + i * 0.08}s`, animationFillMode: 'both' }}
              >
                <span className="text-3xl md:text-4xl">{option.emoji}</span>
                <span className={`font-label text-[12px] uppercase tracking-widest font-bold ${isSelected ? 'text-on-primary-container' : 'text-on-surface-variant'}`}>{option.label}</span>
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm text-on-primary">check</span>
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ─── Receipt ──────────────────────────────────────────────────────────────────
function ReceiptView({ selections, selectedDate, selectedTime, onBack }) {
  const r = t.pijamadaPage.receipt
  const receiptRef = useRef(null)
  const [downloading, setDownloading] = useState(false)

  const handleDownload = useCallback(async () => {
    if (!receiptRef.current || downloading) return
    setDownloading(true)
    try {
      const canvas = await html2canvas(receiptRef.current, {
        backgroundColor: '#ffffff',
        scale: 3,
        useCORS: true,
      })
      const link = document.createElement('a')
      link.download = 'pijamada.png'
      link.href = canvas.toDataURL('image/png')
      link.click()
    } finally {
      setDownloading(false)
    }
  }, [downloading])

  const getItems = (categoryId) => {
    const cat = CATEGORIES.find(c => c.id === categoryId)
    if (!cat?.options) return []
    return (selections[categoryId] || []).map(id => cat.options.find(o => o.id === id)).filter(Boolean)
  }

  const totalItems = Object.values(selections).reduce((sum, arr) => sum + arr.length, 0)
  const now = new Date()
  const dateStr = now.toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit', year: 'numeric' })
  const timeStr = selectedTime ? formatTime(selectedTime) : now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-6 pt-24 pb-16">
      <div className="w-full max-w-sm mx-auto animate-[fadeUp_0.5s_ease-out]">
        <h1 className="font-headline text-4xl font-black italic uppercase mb-2">El Recibo</h1>
        <p className="font-body text-sm italic text-outline/60 mb-6">todo lo que mi amorcito quiere, al mejor precio</p>
        <div ref={receiptRef} className="pt-3 pb-3 bg-surface">
          <div className="bg-white p-8 shadow-2xl relative">
            {/* Zigzag top */}
            <div className="absolute -top-3 left-0 right-0 h-3 overflow-hidden">
              <div className="w-full h-6" style={{ backgroundImage: 'linear-gradient(135deg, #fff 25%, transparent 25%), linear-gradient(225deg, #fff 25%, transparent 25%)', backgroundSize: '12px 12px', transform: 'scaleY(-1)' }}></div>
            </div>

            <div className="text-center mb-6 pb-4 border-b border-dashed border-outline-variant/40">
              <h2 className="font-headline text-2xl font-black italic tracking-tight">{r.title}</h2>
              <p className="font-label text-[10px] uppercase tracking-[0.4em] text-outline mt-1">{r.subtitle}</p>
              <div className="flex justify-between mt-3 font-label text-[10px] text-outline">
                <span>{dateStr}</span>
                <span>{timeStr}</span>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              {CATEGORIES.filter(c => !c.isCalendar).map(category => {
                const items = getItems(category.id)
                if (items.length === 0) return null
                return (
                  <div key={category.id}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm">{category.icon}</span>
                      <span className="font-label text-[10px] uppercase tracking-[0.3em] text-outline font-bold">{category.title}</span>
                    </div>
                    {items.map(item => (
                      <div key={item.id} className="flex justify-between items-center py-1 pl-6">
                        <span className="font-body text-sm text-on-surface">{item.emoji} {item.label}</span>
                        <span className="font-label text-[10px] text-outline">x1</span>
                      </div>
                    ))}
                  </div>
                )
              })}
              {selectedDate && (
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm">📅</span>
                    <span className="font-label text-[10px] uppercase tracking-[0.3em] text-outline font-bold">{r.fechaLabel}</span>
                  </div>
                  <div className="py-1 pl-6 space-y-0.5">
                    <span className="font-body text-sm text-on-surface capitalize block">{formatDate(selectedDate)}</span>
                    {selectedTime && (
                      <span className="font-body text-sm text-primary italic">{formatTime(selectedTime)}</span>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-dashed border-outline-variant/40 pt-3 mb-6">
              <div className="flex justify-between items-center">
                <span className="font-label text-[11px] uppercase tracking-[0.2em] font-bold">{r.total}</span>
                <span className="font-headline text-lg font-black">{totalItems} {r.totalUnit}</span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="font-label text-[10px] uppercase tracking-[0.2em] text-outline">{r.precioLabel}</span>
                <span className="font-body text-sm italic text-primary">{r.precioValue}</span>
              </div>
            </div>

            <div className="flex justify-center gap-[2px] mb-4">
              {Array.from({ length: 30 }, (_, i) => (
                <div key={i} className="bg-on-background" style={{ width: i % 3 === 0 ? '2px' : '1px', height: '32px' }}></div>
              ))}
            </div>

            <p className="text-center font-body text-xs italic text-outline">{r.thanks}</p>

            {/* Zigzag bottom */}
            <div className="absolute -bottom-3 left-0 right-0 h-3 overflow-hidden">
              <div className="w-full h-6" style={{ backgroundImage: 'linear-gradient(315deg, #fff 25%, transparent 25%), linear-gradient(45deg, #fff 25%, transparent 25%)', backgroundSize: '12px 12px', transform: 'scaleY(-1)' }}></div>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mt-10">
          <button onClick={onBack} className="flex-1 py-4 border-2 border-outline-variant/30 font-label text-[12px] uppercase tracking-widest font-bold text-outline hover:bg-surface-container transition-colors min-h-[44px]">
            {r.backToHome}
          </button>
          <button onClick={handleDownload} disabled={downloading} className="flex-1 py-4 bg-on-background text-surface font-label text-[12px] uppercase tracking-widest font-bold hover:bg-on-background/80 transition-colors min-h-[44px] disabled:opacity-50">
            {downloading ? '...' : r.downloadReceipt}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Overview ─────────────────────────────────────────────────────────────────
function PijamadaOverview({ selections, selectedDate, selectedTime, onBuild, onRebuild, onEditCategory, onShowReceipt }) {
  const ov = t.pijamadaPage.overview
  const [showConfirm, setShowConfirm] = useState(false)

  const hasAnySelection = Object.values(selections).some(arr => arr.length > 0) || selectedDate !== null

  const handleRebuildClick = () => {
    if (hasAnySelection) {
      setShowConfirm(true)
    } else {
      onBuild()
    }
  }

  return (
    <div className="min-h-screen w-full px-6 pb-32 pt-24 md:pt-28">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-10 animate-[fadeUp_0.5s_ease-out]">
          <h1 className="font-headline text-5xl md:text-6xl font-black italic tracking-tight text-on-background">{ov.title}</h1>
          <p className="font-body text-base italic text-on-surface-variant mt-2">{ov.subtitle}</p>
        </div>

        {/* Build CTA */}
        <button
          onClick={handleRebuildClick}
          className="w-full bg-on-background text-surface font-label text-[12px] uppercase tracking-widest font-bold py-5 min-h-[56px] mb-10 hover:bg-primary transition-colors animate-[fadeUp_0.5s_ease-out_0.1s_both]"
        >
          {hasAnySelection ? ov.rebuildButton : ov.buildButton} →
        </button>

        {/* Confirm rebuild dialog */}
        {showConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm px-6">
            <div className="w-full max-w-sm bg-surface border border-outline-variant/30 p-8 shadow-2xl animate-[fadeUp_0.3s_ease-out]">
              <p className="font-headline text-xl font-black italic tracking-tight text-on-background mb-2">
                {ov.rebuildConfirm.question}
              </p>
              <p className="font-body text-sm text-on-surface-variant italic mb-8">
                {ov.rebuildConfirm.sub}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 py-3 border-2 border-outline-variant/30 font-label text-[11px] uppercase tracking-widest font-bold text-outline hover:bg-surface-container transition-colors min-h-[44px]"
                >
                  {ov.rebuildConfirm.no}
                </button>
                <button
                  onClick={() => { setShowConfirm(false); onRebuild() }}
                  className="flex-1 py-3 bg-on-background text-surface font-label text-[11px] uppercase tracking-widest font-bold hover:bg-on-background/80 transition-colors min-h-[44px]"
                >
                  {ov.rebuildConfirm.yes}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Category mini-cards grid */}
        <div className="grid grid-cols-2 gap-3 mb-10">
          {CATEGORIES.map((category, i) => {
            const isCalendar = category.isCalendar
            const selectedIds = isCalendar ? [] : (selections[category.id] || [])
            const hasDate = isCalendar && selectedDate && selectedTime
            const hasSelection = isCalendar ? hasDate : selectedIds.length > 0

            const selectedItems = isCalendar
              ? []
              : selectedIds.map(id => category.options.find(o => o.id === id)).filter(Boolean)

            return (
              <button
                key={category.id}
                onClick={() => onEditCategory(i)}
                className={`text-left p-4 border-2 transition-all duration-300 min-h-[100px] flex flex-col gap-2 animate-[fadeUp_0.4s_ease-out_both] ${hasSelection
                    ? 'border-primary/60 bg-primary-container'
                    : 'border-outline-variant/30 bg-surface-container hover:border-outline-variant'
                  }`}
                style={{ animationDelay: `${0.15 + i * 0.06}s` }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xl">{category.icon}</span>
                  {hasSelection && (
                    <span className="material-symbols-outlined text-sm text-primary">check_circle</span>
                  )}
                </div>
                <span className={`font-label text-[10px] uppercase tracking-widest font-bold leading-tight ${hasSelection ? 'text-on-primary-container' : 'text-on-surface-variant'}`}>
                  {category.title}
                </span>
                {hasSelection ? (
                  <div className="flex flex-wrap gap-1 mt-auto">
                    {isCalendar ? (
                      <span className="font-body text-[10px] italic text-on-primary-container/80 capitalize leading-tight">
                        {formatDate(selectedDate)}{selectedTime ? ` · ${formatTime(selectedTime)}` : ''}
                      </span>
                    ) : (
                      selectedItems.slice(0, 2).map(item => (
                        <span key={item.id} className="text-[11px]">{item.emoji}</span>
                      ))
                    )}
                    {!isCalendar && selectedItems.length > 2 && (
                      <span className="font-label text-[9px] text-on-primary-container/60">+{selectedItems.length - 2}</span>
                    )}
                  </div>
                ) : (
                  <span className="font-body text-[10px] italic text-outline/60 mt-auto">{ov.notSelected}</span>
                )}
              </button>
            )
          })}
        </div>

        {/* Show receipt button */}
        <button
          onClick={onShowReceipt}
          disabled={!hasAnySelection}
          className={`w-full py-4 border-2 font-label text-[12px] uppercase tracking-widest font-bold min-h-[44px] transition-all ${hasAnySelection
              ? 'border-primary text-primary hover:bg-primary hover:text-on-primary'
              : 'border-outline-variant/20 text-outline/30 cursor-not-allowed'
            }`}
        >
          {ov.showReceipt}
        </button>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function PijamadaPage() {
  useRequireDiscovery()
  const location = useLocation()
  const { sessionId } = useSession()

  const [selections, setSelections] = useState(initSelections)
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [view, setView] = useState('overview')   // 'overview' | 'stepper' | 'receipt'
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isSingleStep, setIsSingleStep] = useState(false)
  const [loading, setLoading] = useState(true)
  const loaded = useRef(false)

  // Fetch initial state from API
  useEffect(() => {
    getPijamada(sessionId).then(data => {
      const sel = data.selections && Object.keys(data.selections).length > 0
        ? data.selections
        : initSelections()
      setSelections(sel)
      setSelectedDate(data.date ? new Date(data.date) : null)
      setSelectedTime(data.time || null)
      loaded.current = true
      setLoading(false)
    }).catch(err => {
      console.error('Failed to load pijamada:', err)
      loaded.current = true
      setLoading(false)
    })
  }, [sessionId])

  // Handle navigation state from CakePage (after data loads)
  useEffect(() => {
    if (loading) return
    if (location.state?.openStepper) {
      const startStep = location.state.startStep ?? 0
      setCurrentIndex(startStep)
      const hasExisting = Object.values(selections).some(arr => arr.length > 0) || selectedDate !== null
      setIsSingleStep(hasExisting)
      setView('stepper')
    }
  }, [loading])

  // Persist selections to API
  useEffect(() => {
    if (!loaded.current) return
    updatePijamada(sessionId, { selections }).catch(console.error)
  }, [selections, sessionId])

  // Persist date to API
  useEffect(() => {
    if (!loaded.current) return
    updatePijamada(sessionId, {
      date: selectedDate ? selectedDate.toISOString().split('T')[0] : null,
    }).catch(console.error)
  }, [selectedDate, sessionId])

  // Persist time to API
  useEffect(() => {
    if (!loaded.current) return
    updatePijamada(sessionId, { time: selectedTime || null }).catch(console.error)
  }, [selectedTime, sessionId])

  const toggleOption = (categoryId, optionId) => {
    const cat = CATEGORIES.find(c => c.id === categoryId)
    setSelections(prev => {
      const current = prev[categoryId] || []
      let next
      if (cat?.singleSelect) {
        next = current.includes(optionId) ? [] : [optionId]
      } else {
        next = current.includes(optionId)
          ? current.filter(id => id !== optionId)
          : [...current, optionId]
      }
      return { ...prev, [categoryId]: next }
    })
  }

  const currentCategory = CATEGORIES[currentIndex]
  const canProceed = currentCategory?.isCalendar
    ? selectedDate !== null && selectedTime !== null
    : (selections[currentCategory?.id] || []).length > 0

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'instant' })

  const handleNext = () => {
    scrollTop()
    if (isSingleStep) {
      setView('overview')
    } else if (currentIndex < CATEGORIES.length - 1) {
      setCurrentIndex(prev => prev + 1)
    } else {
      setView('receipt')
    }
  }

  const handleBack = () => {
    scrollTop()
    if (isSingleStep) {
      setView('overview')
    } else if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1)
    } else {
      setView('overview')
    }
  }

  const handleBuild = () => {
    scrollTop()
    setCurrentIndex(0)
    setIsSingleStep(false)
    setView('stepper')
  }

  const handleRebuild = () => {
    scrollTop()
    setSelections(initSelections())
    setSelectedDate(null)
    setSelectedTime(null)
    setCurrentIndex(0)
    setIsSingleStep(false)
    setView('stepper')
  }

  const handleEditCategory = (index) => {
    scrollTop()
    setCurrentIndex(index)
    setIsSingleStep(true)
    setView('stepper')
  }


  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent animate-spin"></div>
      </div>
    )
  }

  const isInStepper = view === 'stepper'
  const isInReceipt = view === 'receipt'
  const isInOverview = view === 'overview'

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SideNavBar />

      {/* Subtle dot pattern */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #7b6100 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

      {/* Progress bar — stepper only */}
      {isInStepper && (
        <div className="fixed top-0 left-0 right-0 z-40 h-1 bg-outline-variant/10">
          <div
            className="h-full gold-leaf-gradient transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{ width: `${((currentIndex + 1) / CATEGORIES.length) * 100}%` }}
          ></div>
        </div>
      )}

      {/* Step indicator — stepper only */}
      {isInStepper && (
        <div className="fixed top-6 right-6 z-40 font-label text-[11px] uppercase tracking-[0.3em] text-outline">
          {currentIndex + 1} / {CATEGORIES.length}
        </div>
      )}

      {/* Views */}
      <div className="relative">
        {isInOverview && (
          <PijamadaOverview
            selections={selections}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onBuild={handleBuild}
            onRebuild={handleRebuild}
            onEditCategory={handleEditCategory}
            onShowReceipt={() => { scrollTop(); setView('receipt') }}
          />
        )}

        {isInStepper && CATEGORIES.map((category, i) =>
          category.isCalendar ? (
            <DateCard
              key={category.id}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              selectedTime={selectedTime}
              onSelectTime={setSelectedTime}
              isActive={i === currentIndex}
            />
          ) : (
            <CategoryCard
              key={category.id}
              category={category}
              selections={selections}
              onToggle={toggleOption}
              isActive={i === currentIndex}
            />
          )
        )}

        {isInReceipt && (
          <ReceiptView
            selections={selections}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onBack={() => { scrollTop(); setView('overview') }}
          />
        )}
      </div>

      {!isInStepper && <Footer />}

      {/* Nav buttons — stepper only */}
      {isInStepper && (
        <div className="fixed bottom-0 left-0 right-0 z-40 px-6 py-6 flex gap-4 max-w-lg mx-auto">
          <button
            onClick={handleBack}
            className="py-4 px-6 border-2 border-outline-variant/30 bg-background font-label text-[12px] uppercase tracking-widest font-bold text-outline hover:bg-surface-container transition-colors min-h-[44px]"
            aria-label={t.pijamadaPage.backAria}
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
          </button>
          <button
            onClick={handleNext}
            disabled={!canProceed}
            className={`flex-1 py-4 font-label text-[12px] uppercase tracking-widest font-bold transition-all min-h-[44px] ${canProceed
                ? 'bg-on-background text-surface hover:bg-on-background/80'
                : 'bg-outline-variant/20 text-outline/40 cursor-not-allowed'
              }`}
          >
            {isSingleStep
              ? t.pijamadaPage.save
              : currentIndex < CATEGORIES.length - 1
                ? t.pijamadaPage.next
                : t.pijamadaPage.viewOrder
            }
          </button>
        </div>
      )}
    </div>
  )
}
