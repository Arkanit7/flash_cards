import React, { useState, useMemo } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Volume2,
  Search,
} from 'lucide-react'
import vocabulary from './vocabulary'

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredVocab = useMemo(() => {
    return vocabulary.filter(
      (item) =>
        item.english.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.german.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }, [searchQuery])

  const nextCard = () => {
    setIsFlipped(false)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredVocab.length)
    }, 150)
  }

  const prevCard = () => {
    setIsFlipped(false)
    setTimeout(() => {
      setCurrentIndex(
        (prev) => (prev - 1 + filteredVocab.length) % filteredVocab.length,
      )
    }, 150)
  }

  const reset = () => {
    setCurrentIndex(0)
    setIsFlipped(false)
  }

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'de-DE'
    window.speechSynthesis.speak(utterance)
  }

  const currentItem = filteredVocab[currentIndex]

  const getCardColor = (type) => {
    switch (type) {
      case 'masculine':
        return 'border-blue-400 text-blue-700'
      case 'feminine':
        return 'border-pink-400 text-pink-700'
      case 'neuter':
        return 'border-lime-400 text-lime-700'
      case 'verb':
        return 'border-orange-400 text-orange-700'
      default:
        return 'border-gray-400 text-gray-700'
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md space-y-6">
        {/* Header & Progress */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-slate-800">
            Deutsch Flashcards
          </h1>
          <p className="text-slate-500">
            {filteredVocab.length > 0
              ? `${currentIndex + 1} / ${filteredVocab.length}`
              : 'No results'}
          </p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search words..."
            className="w-full pl-10 pr-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setCurrentIndex(0)
            }}
          />
        </div>

        {/* Card Container */}
        {filteredVocab.length > 0 ? (
          <div
            className="relative h-64 w-full perspective-1000 cursor-pointer"
            onClick={() => setIsFlipped(!isFlipped)}
          >
            <div
              className={`relative w-full h-full transition-all duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}
            >
              {/* Front (English) */}
              <div className="absolute inset-0 bg-white rounded-3xl shadow-xl border-2 border-slate-100 flex items-center justify-center p-8 backface-hidden">
                <div className="text-center">
                  <span className="text-xs uppercase tracking-widest text-slate-400 mb-2 block">
                    English
                  </span>
                  <p className="text-3xl font-medium text-slate-800">
                    {currentItem.english}
                  </p>
                </div>
              </div>

              {/* Back (German) */}
              <div
                className={`absolute inset-0 bg-white rounded-3xl shadow-xl border-t-8 flex items-center justify-center p-8 backface-hidden rotate-y-180 ${getCardColor(currentItem.type)}`}
              >
                <div className="text-center">
                  <span className="text-xs uppercase tracking-widest opacity-60 mb-2 block">
                    Deutsch
                  </span>
                  <p className="text-4xl font-bold mb-2">
                    {currentItem.german}
                  </p>
                  {currentItem.plural && (
                    <p className="text-lg opacity-80">
                      Plural: {currentItem.plural}
                    </p>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      speak(currentItem.german)
                    }}
                    className="mt-6 p-2 rounded-full hover:bg-slate-100 transition-colors"
                  >
                    <Volume2 className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-slate-400">
            No words match your search.
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center justify-between px-4">
          <button
            onClick={prevCard}
            className="p-4 bg-white rounded-full shadow-md hover:shadow-lg active:scale-95 transition-all text-slate-600"
            disabled={filteredVocab.length <= 1}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={reset}
            className="p-3 bg-white rounded-full shadow-sm hover:shadow-md active:rotate-180 transition-all text-slate-400"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          <button
            onClick={nextCard}
            className="p-4 bg-white rounded-full shadow-md hover:shadow-lg active:scale-95 transition-all text-slate-600"
            disabled={filteredVocab.length <= 1}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="text-center text-xs text-slate-400">
          Tip: Tap the card to flip. Use the volume icon to hear the
          pronunciation!
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `,
        }}
      />
    </div>
  )
}
