import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SideNavBar from '../components/SideNavBar'
import MiniCalendar, { formatDate } from '../components/MiniCalendar'
import { useRequireDiscovery } from '../context/DiscoveryContext'

const CATEGORIES = [
  {
    id: 'pastel',
    title: 'El Pastel',
    subtitle: 'Elige el sabor perfecto',
    icon: '🎂',
    options: [
      { id: 'chocolate', label: 'Chocolate', emoji: '🍫' },
      { id: 'fresa', label: 'Fresa', emoji: '🍓' },
      { id: 'vainilla', label: 'Vainilla', emoji: '🍦' },
      { id: 'red-velvet', label: 'Red Velvet', emoji: '🧁' },
    ],
  },
  {
    id: 'bebidas',
    title: 'Las Bebidas',
    subtitle: 'Para brindar toda la noche',
    icon: '🥤',
    options: [
      { id: 'refresco', label: 'Refrescos', emoji: '🥤' },
      { id: 'jugo', label: 'Jugos', emoji: '🧃' },
      { id: 'cafe', label: 'Café / Chocolate', emoji: '☕' },
      { id: 'smoothie', label: 'Smoothies', emoji: '🫐' },
    ],
  },
  {
    id: 'snacks',
    title: 'Los Snacks',
    subtitle: 'Para picar entre películas',
    icon: '🍿',
    options: [
      { id: 'palomitas', label: 'Palomitas', emoji: '🍿' },
      { id: 'pizza', label: 'Pizza', emoji: '🍕' },
      { id: 'nachos', label: 'Nachos', emoji: '🧀' },
      { id: 'hot-dogs', label: 'Hot Dogs', emoji: '🌭' },
    ],
  },
  {
    id: 'dulces',
    title: 'Los Dulces',
    subtitle: 'Lo más importante',
    icon: '🍬',
    options: [
      { id: 'gomitas', label: 'Gomitas', emoji: '🍬' },
      { id: 'chocolate-dulce', label: 'Chocolates', emoji: '🍫' },
      { id: 'galletas', label: 'Galletas', emoji: '🍪' },
      { id: 'helado', label: 'Helado', emoji: '🍨' },
    ],
  },
  {
    id: 'actividades',
    title: 'Las Actividades',
    subtitle: 'Para no dormir nunca',
    icon: '🎮',
    options: [
      { id: 'peliculas', label: 'Películas', emoji: '🎬' },
      { id: 'juegos', label: 'Juegos de mesa', emoji: '🎲' },
      { id: 'karaoke', label: 'Karaoke', emoji: '🎤' },
      { id: 'videojuegos', label: 'Videojuegos', emoji: '🎮' },
    ],
  },
  {
    id: 'fecha',
    title: 'La Fecha',
    subtitle: 'Cuándo será la noche',
    icon: '📅',
    isCalendar: true,
  },
]

function DateCard({ selectedDate, onSelectDate, isActive }) {
  return (
    <div
      className={`min-h-screen w-full flex flex-col items-center justify-center px-6 py-16 transition-opacity duration-500 ${
        isActive ? 'opacity-100' : 'opacity-0 pointer-events-none absolute inset-0'
      }`}
    >
      <div className="w-full max-w-sm mx-auto flex flex-col items-center">
        <span className="text-6xl md:text-7xl mb-6 animate-[fadeUp_0.5s_ease-out]">📅</span>
        <h2 className="font-headline text-4xl md:text-5xl font-black italic tracking-tight text-on-background text-center mb-2 animate-[fadeUp_0.5s_ease-out_0.1s_both]">
          La Fecha
        </h2>
        <p className="font-body text-base italic text-on-surface-variant mb-10 animate-[fadeUp_0.5s_ease-out_0.15s_both]">
          Cuándo será la noche
        </p>

        <div className="w-full bg-surface-container border border-outline-variant/20 p-6 animate-[fadeUp_0.4s_ease-out_0.2s_both]">
          <MiniCalendar onSelect={onSelectDate} selected={selectedDate} />
        </div>

        {selectedDate && (
          <p className="mt-6 font-body text-lg italic text-primary text-center capitalize animate-[fadeUp_0.3s_ease-out]">
            {formatDate(selectedDate)}
          </p>
        )}
      </div>
    </div>
  )
}

function CategoryCard({ category, selections, onToggle, isActive }) {
  const selected = selections[category.id] || []

  return (
    <div
      className={`min-h-screen w-full flex flex-col items-center justify-center px-6 py-16 transition-opacity duration-500 ${
        isActive ? 'opacity-100' : 'opacity-0 pointer-events-none absolute inset-0'
      }`}
    >
      <div className="w-full max-w-lg mx-auto flex flex-col items-center">
        {/* Icon */}
        <span className="text-6xl md:text-7xl mb-6 animate-[fadeUp_0.5s_ease-out]">{category.icon}</span>

        {/* Title */}
        <h2 className="font-headline text-4xl md:text-5xl font-black italic tracking-tight text-on-background text-center mb-2 animate-[fadeUp_0.5s_ease-out_0.1s_both]">
          {category.title}
        </h2>
        <p className="font-body text-base italic text-on-surface-variant mb-10 animate-[fadeUp_0.5s_ease-out_0.15s_both]">
          {category.subtitle}
        </p>

        {/* Options */}
        <div className="grid grid-cols-2 gap-4 w-full">
          {category.options.map((option, i) => {
            const isSelected = selected.includes(option.id)
            return (
              <button
                key={option.id}
                onClick={() => onToggle(category.id, option.id)}
                className={`relative flex flex-col items-center gap-3 p-6 md:p-8 border-2 transition-all duration-300 min-h-[120px] justify-center animate-[fadeUp_0.4s_ease-out_${0.2 + i * 0.08}s_both] ${
                  isSelected
                    ? 'border-primary bg-primary-container shadow-lg scale-[1.02]'
                    : 'border-outline-variant/30 bg-surface-container hover:border-outline-variant hover:shadow-md'
                }`}
                style={{ animationDelay: `${0.2 + i * 0.08}s`, animationFillMode: 'both' }}
              >
                <span className="text-3xl md:text-4xl">{option.emoji}</span>
                <span className={`font-label text-[12px] uppercase tracking-widest font-bold ${
                  isSelected ? 'text-on-primary-container' : 'text-on-surface-variant'
                }`}>
                  {option.label}
                </span>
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

function ReceiptSummary({ selections, selectedDate, onReset }) {
  const navigate = useNavigate()

  const getSelectedLabels = (categoryId) => {
    const category = CATEGORIES.find(c => c.id === categoryId)
    if (!category.options) return []
    const selected = selections[categoryId] || []
    return selected.map(id => category.options.find(o => o.id === id)).filter(Boolean)
  }

  const totalItems = Object.values(selections).reduce((sum, arr) => sum + arr.length, 0)
  const now = new Date()
  const dateStr = now.toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit', year: 'numeric' })
  const timeStr = now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm mx-auto animate-[fadeUp_0.5s_ease-out]">
        {/* Receipt */}
        <div className="bg-white p-8 shadow-2xl relative">
          {/* Zigzag top edge */}
          <div className="absolute -top-3 left-0 right-0 h-3 overflow-hidden">
            <div className="w-full h-6" style={{
              backgroundImage: 'linear-gradient(135deg, #fff 25%, transparent 25%), linear-gradient(225deg, #fff 25%, transparent 25%)',
              backgroundSize: '12px 12px',
              backgroundPosition: '0 0',
            }}></div>
          </div>

          {/* Header */}
          <div className="text-center mb-6 pb-4 border-b border-dashed border-outline-variant/40">
            <h2 className="font-headline text-2xl font-black italic tracking-tight">LA PIJAMADA</h2>
            <p className="font-label text-[10px] uppercase tracking-[0.4em] text-outline mt-1">Orden de la noche</p>
            <div className="flex justify-between mt-3 font-label text-[10px] text-outline">
              <span>{dateStr}</span>
              <span>{timeStr}</span>
            </div>
          </div>

          {/* Items */}
          <div className="space-y-4 mb-6">
            {CATEGORIES.filter(c => !c.isCalendar).map(category => {
              const items = getSelectedLabels(category.id)
              if (items.length === 0) return null
              return (
                <div key={category.id}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm">{category.icon}</span>
                    <span className="font-label text-[10px] uppercase tracking-[0.3em] text-outline font-bold">{category.title}</span>
                  </div>
                  {items.map((item) => (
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
                  <span className="font-label text-[10px] uppercase tracking-[0.3em] text-outline font-bold">La Fecha</span>
                </div>
                <div className="py-1 pl-6">
                  <span className="font-body text-sm text-on-surface capitalize">{formatDate(selectedDate)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Total line */}
          <div className="border-t border-dashed border-outline-variant/40 pt-3 mb-6">
            <div className="flex justify-between items-center">
              <span className="font-label text-[11px] uppercase tracking-[0.2em] font-bold">Total</span>
              <span className="font-headline text-lg font-black">{totalItems} cosas</span>
            </div>
            <div className="flex justify-between items-center mt-1">
              <span className="font-label text-[10px] uppercase tracking-[0.2em] text-outline">Precio</span>
              <span className="font-body text-sm italic text-primary">Una noche increíble</span>
            </div>
          </div>

          {/* Barcode-style decoration */}
          <div className="flex justify-center gap-[2px] mb-4">
            {Array.from({ length: 30 }, (_, i) => (
              <div
                key={i}
                className="bg-on-background"
                style={{ width: Math.random() > 0.5 ? '2px' : '1px', height: '32px' }}
              ></div>
            ))}
          </div>

          <p className="text-center font-body text-xs italic text-outline">
            Gracias por tu orden
          </p>

          {/* Zigzag bottom edge */}
          <div className="absolute -bottom-3 left-0 right-0 h-3 overflow-hidden">
            <div className="w-full h-6" style={{
              backgroundImage: 'linear-gradient(315deg, #fff 25%, transparent 25%), linear-gradient(45deg, #fff 25%, transparent 25%)',
              backgroundSize: '12px 12px',
              backgroundPosition: '0 0',
            }}></div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 mt-10">
          <button
            onClick={onReset}
            className="flex-1 py-4 border-2 border-outline-variant/30 font-label text-[12px] uppercase tracking-widest font-bold text-outline hover:bg-surface-container transition-colors min-h-[44px]"
          >
            Empezar de nuevo
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex-1 py-4 bg-on-background text-surface font-label text-[12px] uppercase tracking-widest font-bold hover:bg-on-background/80 transition-colors min-h-[44px]"
          >
            Volver al mural
          </button>
        </div>
      </div>
    </div>
  )
}

export default function PijamadaPage() {
  useRequireDiscovery()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selections, setSelections] = useState(() => {
    const initial = {}
    CATEGORIES.forEach(c => { initial[c.id] = [] })
    return initial
  })
  const [selectedDate, setSelectedDate] = useState(null)
  const [showReceipt, setShowReceipt] = useState(false)

  const toggleOption = (categoryId, optionId) => {
    setSelections(prev => {
      const current = prev[categoryId] || []
      const next = current.includes(optionId)
        ? current.filter(id => id !== optionId)
        : [...current, optionId]
      return { ...prev, [categoryId]: next }
    })
  }

  const currentCategory = CATEGORIES[currentIndex]
  const canProceed = currentCategory?.isCalendar
    ? selectedDate !== null
    : (selections[currentCategory?.id] || []).length > 0

  const handleNext = () => {
    if (currentIndex < CATEGORIES.length - 1) {
      setCurrentIndex(prev => prev + 1)
    } else {
      setShowReceipt(true)
    }
  }

  const handleBack = () => {
    if (showReceipt) {
      setShowReceipt(false)
    } else if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1)
    }
  }

  const handleReset = () => {
    const initial = {}
    CATEGORIES.forEach(c => { initial[c.id] = [] })
    setSelections(initial)
    setSelectedDate(null)
    setCurrentIndex(0)
    setShowReceipt(false)
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SideNavBar />

      {/* Subtle pattern */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle, #7b6100 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}></div>

      {/* Progress bar */}
      {!showReceipt && (
        <div className="fixed top-0 left-0 right-0 z-40 h-1 bg-outline-variant/10">
          <div
            className="h-full gold-leaf-gradient transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{ width: `${((currentIndex + 1) / CATEGORIES.length) * 100}%` }}
          ></div>
        </div>
      )}

      {/* Step indicator */}
      {!showReceipt && (
        <div className="fixed top-6 right-6 z-40 font-label text-[11px] uppercase tracking-[0.3em] text-outline">
          {currentIndex + 1} / {CATEGORIES.length}
        </div>
      )}

      {/* Category cards */}
      <div className="relative">
        {showReceipt ? (
          <ReceiptSummary selections={selections} selectedDate={selectedDate} onReset={handleReset} />
        ) : (
          CATEGORIES.map((category, i) =>
            category.isCalendar ? (
              <DateCard
                key={category.id}
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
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
          )
        )}
      </div>

      {/* Navigation buttons */}
      {!showReceipt && (
        <div className="fixed bottom-0 left-0 right-0 z-40 px-6 py-6 flex gap-4 max-w-lg mx-auto">
          {currentIndex > 0 && (
            <button
              onClick={handleBack}
              className="py-4 px-6 border-2 border-outline-variant/30 bg-background font-label text-[12px] uppercase tracking-widest font-bold text-outline hover:bg-surface-container transition-colors min-h-[44px]"
              aria-label="Regresar"
            >
              <span className="material-symbols-outlined text-lg">arrow_back</span>
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!canProceed}
            className={`flex-1 py-4 font-label text-[12px] uppercase tracking-widest font-bold transition-all min-h-[44px] ${
              canProceed
                ? 'bg-on-background text-surface hover:bg-on-background/80'
                : 'bg-outline-variant/20 text-outline/40 cursor-not-allowed'
            }`}
          >
            {currentIndex < CATEGORIES.length - 1 ? 'Siguiente' : 'Ver mi orden'}
          </button>
        </div>
      )}
    </div>
  )
}
