import React, { useState } from 'react';
import { Languages, Eye, EyeOff } from 'lucide-react';
import { StudyProvider } from './components/StudyPrimitives';
import { Course1View } from './components/Course1View';
import { Course2View } from './components/Course2View';
import { Course3View } from './components/Course3View';

type ActiveTab = 'course1' | 'course2' | 'course3';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('course1');
  const [showAllTranslations, setShowAllTranslations] = useState(false);
  const [showAllAnswers, setShowAllAnswers] = useState(false);

  const navigateAndScroll = (tab: ActiveTab, anchorId?: string) => {
    setActiveTab(tab);
    if (anchorId) {
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <StudyProvider
      value={{
        showAllTranslations,
        setShowAllTranslations,
        showAllAnswers,
        setShowAllAnswers,
      }}
    >
      <div className="min-h-screen flex flex-col bg-[#FFF8F1] text-[#1F140E]">
        {/* Rich Saturated Orange Top Navigation Bar (Strict 3-Zone Header) */}
        <header className="sticky top-0 z-30 bg-[#C2410C] text-white shadow-sm">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Brand Wordmark */}
            <button
              type="button"
              onClick={() => navigateAndScroll('course1')}
              className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200 rounded"
            >
              Lengua 1.º ESO
            </button>

            {/* Zone 2: 4 Single-line Nav Links */}
            <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
              <button
                type="button"
                onClick={() => navigateAndScroll('course1')}
                className={`whitespace-nowrap shrink-0 pb-1 transition-colors cursor-pointer ${
                  activeTab === 'course1'
                    ? 'text-white border-b-2 border-amber-300 font-semibold'
                    : 'text-orange-100 hover:text-white'
                }`}
              >
                Análisis (I–XI)
              </button>
              <button
                type="button"
                onClick={() => navigateAndScroll('course2')}
                className={`whitespace-nowrap shrink-0 pb-1 transition-colors cursor-pointer ${
                  activeTab === 'course2'
                    ? 'text-white border-b-2 border-amber-300 font-semibold'
                    : 'text-orange-100 hover:text-white'
                }`}
              >
                Temario (1–14)
              </button>
              <button
                type="button"
                onClick={() => navigateAndScroll('course3')}
                className={`whitespace-nowrap shrink-0 pb-1 transition-colors cursor-pointer ${
                  activeTab === 'course3'
                    ? 'text-white border-b-2 border-amber-300 font-semibold'
                    : 'text-orange-100 hover:text-white'
                }`}
              >
                El jardín (1–8)
              </button>
              <button
                type="button"
                onClick={() => navigateAndScroll('course3', 'c3-s6')}
                className="whitespace-nowrap shrink-0 pb-1 text-orange-100 hover:text-white transition-colors cursor-pointer"
              >
                Test (10)
              </button>
            </nav>

            {/* Zone 3: 1 Primary CTA */}
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => navigateAndScroll('course2', 'c2-t14')}
                className="px-4 py-2 text-xs font-bold text-[#9A3412] bg-amber-100 hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Simulacro (14)
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Tab Strip (non-sticky) */}
        <div className="md:hidden bg-[#FFF1E6] border-b border-orange-200 px-4 py-2.5 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => navigateAndScroll('course1')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 ${
              activeTab === 'course1' ? 'bg-[#EA580C] text-white' : 'bg-white text-[#7C2D12] border border-orange-200'
            }`}
          >
            Análisis (I–XI)
          </button>
          <button
            type="button"
            onClick={() => navigateAndScroll('course2')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 ${
              activeTab === 'course2' ? 'bg-[#EA580C] text-white' : 'bg-white text-[#7C2D12] border border-orange-200'
            }`}
          >
            Temario (1–14)
          </button>
          <button
            type="button"
            onClick={() => navigateAndScroll('course3')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 ${
              activeTab === 'course3' ? 'bg-[#EA580C] text-white' : 'bg-white text-[#7C2D12] border border-orange-200'
            }`}
          >
            El jardín (1–8)
          </button>
          <button
            type="button"
            onClick={() => navigateAndScroll('course3', 'c3-s6')}
            className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-white text-[#7C2D12] border border-orange-200 whitespace-nowrap shrink-0"
          >
            Test (10)
          </button>
        </div>

        {/* Study Workspace Controls Bar */}
        <div className="bg-[#FFEDD5]/80 border-b border-orange-200">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-[#7C2D12]">
              Haz clic en cualquier frase en español para ver la traducción al armenio · Սեղմի՛ր իսպաներենի վրա՝ հայերեն թարգմանության համար
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAllTranslations((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  showAllTranslations
                    ? 'bg-[#EA580C] text-white border-[#EA580C]'
                    : 'bg-white text-[#7C2D12] border-orange-300 hover:border-[#EA580C]'
                }`}
              >
                <Languages className="w-3.5 h-3.5" />
                <span>
                  {showAllTranslations
                    ? 'Solo al hacer clic — Միայն սեղմելով'
                    : 'Mostrar traducciones — Բոլոր թարգմանությունները'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setShowAllAnswers((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  showAllAnswers
                    ? 'bg-[#29170D] text-white border-[#29170D]'
                    : 'bg-white text-[#7C2D12] border-orange-300 hover:border-[#29170D]'
                }`}
              >
                {showAllAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>
                  {showAllAnswers
                    ? 'Ocultar respuestas — Թաքցնել պատասխանները'
                    : 'Ver respuestas — Տեսնել բոլոր պատասխանները'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Workspace Container */}
        <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
          {activeTab === 'course1' && <Course1View />}
          {activeTab === 'course2' && <Course2View />}
          {activeTab === 'course3' && <Course3View />}
        </main>

        {/* Warm Editorial Footer */}
        <footer className="border-t border-orange-200 bg-[#FFF1E6] mt-12">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-[#9A3412]">
            <div>Lengua Castellana 1.º ESO · Español — Հայերեն</div>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => navigateAndScroll('course1')}
                className="hover:text-[#1F140E] cursor-pointer"
              >
                Análisis (I–XI)
              </button>
              <button
                type="button"
                onClick={() => navigateAndScroll('course2')}
                className="hover:text-[#1F140E] cursor-pointer"
              >
                Temario (1–14)
              </button>
              <button
                type="button"
                onClick={() => navigateAndScroll('course3')}
                className="hover:text-[#1F140E] cursor-pointer"
              >
                El jardín (1–8)
              </button>
              <button
                type="button"
                onClick={() => navigateAndScroll('course2', 'c2-t14')}
                className="hover:text-[#1F140E] cursor-pointer"
              >
                Simulacro (14)
              </button>
            </div>
          </div>
        </footer>
      </div>
    </StudyProvider>
  );
}
