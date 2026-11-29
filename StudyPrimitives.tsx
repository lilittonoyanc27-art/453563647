import React, { createContext, useContext, useState } from 'react';
import { Volume2, Languages, Eye, EyeOff, CheckCircle2, XCircle, ChevronDown } from 'lucide-react';

interface StudyContextValue {
  showAllTranslations: boolean;
  setShowAllTranslations: (val: boolean) => void;
  showAllAnswers: boolean;
  setShowAllAnswers: (val: boolean) => void;
}

const StudyContext = createContext<StudyContextValue>({
  showAllTranslations: false,
  setShowAllTranslations: () => {},
  showAllAnswers: false,
  setShowAllAnswers: () => {},
});

export const StudyProvider = StudyContext.Provider;

export function useStudy() {
  return useContext(StudyContext);
}

export function speakSpanish(text: string, e?: React.MouseEvent) {
  if (e) e.stopPropagation();
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'es-ES';
  utter.rate = 0.94;
  window.speechSynthesis.speak(utter);
}

interface ClickTranslateProps {
  es: string;
  hy: string;
  highlight?: string;
  className?: string;
  esClassName?: string;
  block?: boolean;
  showActions?: boolean;
  variant?: 'sentence' | 'heading';
}

function renderSpanishWithHighlight(text: string, highlight?: string) {
  if (!highlight) return text;
  const idx = text.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + highlight.length);
  const after = text.slice(idx + highlight.length);
  return (
    <>
      {before}
      <span className="exam-underline">{match}</span>
      {after}
    </>
  );
}

export function ClickTranslate({
  es,
  hy,
  highlight,
  className = '',
  esClassName = '',
  block = true,
  showActions = true,
  variant,
}: ClickTranslateProps) {
  const { showAllTranslations } = useStudy();
  const [localOpen, setLocalOpen] = useState(false);

  const isOpen = showAllTranslations || localOpen;
  const isHeading = variant === 'heading' || esClassName.includes('font-display');

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLocalOpen((prev) => !prev);
  };

  if (!block) {
    return (
      <span className={`inline ${className}`}>
        <button
          type="button"
          onClick={handleToggle}
          title="Haz clic para ver la traducción al armenio · Սեղմի՛ր հայերեն թարգմանության համար"
          className={`inline text-left cursor-pointer px-2 py-0.5 rounded-md text-lg sm:text-xl font-medium leading-snug text-[#1F140E] bg-[#FFF4EA] hover:bg-[#FFEDD5] border-b-2 border-orange-400 hover:border-orange-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${esClassName}`}
        >
          {renderSpanishWithHighlight(es, highlight)}
        </button>
        {isOpen && (
          <span className="inline-block ml-2 mt-1 px-3 py-1 text-lg text-[#29170D] bg-[#FFF7ED] border border-orange-300 rounded-lg font-medium animate-reveal">
            {hy}
          </span>
        )}
      </span>
    );
  }

  if (isHeading) {
    return (
      <div className={`${className}`}>
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={isOpen}
          title="Haz clic para ver la traducción al armenio · Սեղմի՛ր հայերեն թարգմանության համար"
          className="group w-full text-left cursor-pointer es-heading-interactive px-2 py-1 -mx-2 flex items-start justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
        >
          <span className={`block whitespace-pre-line text-2xl sm:text-[28px] font-bold leading-snug text-[#1F140E] group-hover:text-[#C2410C] transition-colors ${esClassName}`}>
            {renderSpanishWithHighlight(es, highlight)}
          </span>
          <ChevronDown
            className={`w-5 h-5 text-orange-500 shrink-0 mt-1.5 transition-transform duration-150 ${
              isOpen ? 'rotate-180 text-orange-700' : 'opacity-70 group-hover:opacity-100'
            }`}
          />
        </button>

        {isOpen && (
          <div className="mt-2 px-4 py-3 bg-[#FFF7ED] border border-orange-200 border-l-4 border-l-[#EA580C] rounded-xl text-lg sm:text-xl text-[#29170D] leading-relaxed font-medium animate-reveal">
            <div className="flex items-start justify-between gap-3">
              <div className="whitespace-pre-line">{hy}</div>
              {showActions && (
                <button
                  type="button"
                  onClick={(e) => speakSpanish(es, e)}
                  title="Escuchar en español · Լսել իսպաներեն"
                  className="p-2 text-orange-700 hover:text-orange-950 hover:bg-orange-200/70 rounded-lg transition-colors cursor-pointer shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`${className}`}>
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        title="Haz clic para ver la traducción al armenio · Սեղմի՛ր հայերեն թարգմանության համար"
        className={`group w-full text-left cursor-pointer es-interactive px-4 sm:px-5 py-3.5 rounded-xl flex items-start justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
          isOpen ? 'es-interactive-open' : ''
        }`}
      >
        <span className={`block whitespace-pre-line text-lg sm:text-[20px] font-medium leading-relaxed text-[#1F140E] ${esClassName}`}>
          {renderSpanishWithHighlight(es, highlight)}
        </span>
        <Languages
          className={`w-4 h-4 shrink-0 mt-1.5 transition-colors ${
            isOpen ? 'text-[#C2410C]' : 'text-orange-400 group-hover:text-[#EA580C]'
          }`}
        />
      </button>

      {isOpen && (
        <div className="mt-2 px-4 sm:px-5 py-3.5 bg-[#FFF4EA] border border-orange-300/90 rounded-xl text-lg sm:text-[19px] text-[#29170D] leading-relaxed font-medium animate-reveal">
          <div className="flex items-start justify-between gap-3">
            <div className="whitespace-pre-line">{hy}</div>
            {showActions && (
              <div className="flex items-center gap-1 shrink-0 pt-0.5">
                <button
                  type="button"
                  onClick={(e) => speakSpanish(es, e)}
                  title="Escuchar en español · Լսել իսպաներեն"
                  className="p-2 text-orange-700 hover:text-orange-950 hover:bg-orange-200/70 rounded-lg transition-colors cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

interface AnswerRevealProps {
  aEs: string;
  aHy: string;
  extraNoteEs?: string;
  extraNoteHy?: string;
  label?: string;
  children?: React.ReactNode;
}

export function AnswerReveal({
  aEs,
  aHy,
  extraNoteEs,
  extraNoteHy,
  label = 'Ver respuesta — Տեսնել պատասխանը',
  children,
}: AnswerRevealProps) {
  const { showAllAnswers } = useStudy();
  const [open, setOpen] = useState(false);

  const isVisible = showAllAnswers || open;

  return (
    <div className="mt-3.5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
          isVisible
            ? 'bg-[#FFF1E6] text-[#9A3412] border-orange-300 hover:bg-[#FFEDD5]'
            : 'bg-[#EA580C] text-white border-[#EA580C] hover:bg-[#C2410C] shadow-xs'
        }`}
      >
        {isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        <span>{isVisible ? 'Ocultar respuesta — Թաքցնել պատասխանը' : label}</span>
      </button>

      {isVisible && (
        <div className="mt-3.5 p-5 bg-white border border-orange-200 rounded-xl space-y-3 shadow-xs animate-reveal">
          <div className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Respuesta correcta · Ճիշտ պատասխան</span>
          </div>
          <ClickTranslate es={aEs} hy={aHy} />
          {extraNoteEs && extraNoteHy && (
            <div className="pt-2 border-t border-orange-100">
              <ClickTranslate es={extraNoteEs} hy={extraNoteHy} />
            </div>
          )}
          {children}
        </div>
      )}
    </div>
  );
}

interface BilingualTableProps {
  headers: string[];
  rows: { es: string; hy: string; col3?: string; col3Hy?: string }[];
  clickToRevealArmenian?: boolean;
}

export function BilingualTable({ headers, rows, clickToRevealArmenian = true }: BilingualTableProps) {
  const { showAllTranslations } = useStudy();
  const [revealedRows, setRevealedRows] = useState<Record<number, boolean>>({});

  const toggleRow = (idx: number) => {
    setRevealedRows((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="overflow-x-auto border border-orange-200/80 rounded-xl bg-white shadow-xs">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-orange-200 bg-[#FFF1E6]">
            {headers.map((h, i) => (
              <th key={i} className="py-3.5 px-4 text-sm font-bold text-[#9A3412]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-orange-100">
          {rows.map((row, idx) => {
            const open = !clickToRevealArmenian || showAllTranslations || Boolean(revealedRows[idx]);
            return (
              <tr
                key={idx}
                onClick={() => clickToRevealArmenian && toggleRow(idx)}
                className={
                  clickToRevealArmenian
                    ? 'hover:bg-[#FFF7ED] cursor-pointer transition-colors'
                    : ''
                }
              >
                <td className="py-3.5 px-4 align-top">
                  <span
                    className={
                      clickToRevealArmenian
                        ? 'text-lg sm:text-[19px] font-semibold leading-snug text-[#1F140E] border-b border-dashed border-orange-400 pb-0.5'
                        : 'text-lg font-semibold text-[#1F140E]'
                    }
                  >
                    {row.es}
                  </span>
                </td>
                <td className="py-3.5 px-4 align-top">
                  {open ? (
                    <div className="px-3.5 py-2 bg-[#FFF7ED] border border-orange-200 rounded-lg text-lg text-[#29170D] font-medium animate-reveal">
                      {row.hy}
                    </div>
                  ) : (
                    <span className="text-sm text-[#C2410C] font-medium inline-flex items-center gap-1.5 pt-1">
                      <Languages className="w-4 h-4 text-orange-600" />
                      <span>Haz clic — Սեղմի՛ր</span>
                    </span>
                  )}
                </td>
                {headers.length >= 3 && (
                  <td className="py-3.5 px-4 align-top">
                    {row.col3 && row.col3Hy ? (
                      <ClickTranslate es={row.col3} hy={row.col3Hy} showActions={false} />
                    ) : (
                      <span className="text-base text-[#29170D]">{row.col3 || ''}</span>
                    )}
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

interface SectionHeadingProps {
  id?: string;
  kicker?: string;
  es: string;
  hy: string;
}

export function SectionHeading({ id, kicker, es, hy }: SectionHeadingProps) {
  return (
    <div id={id} className="scroll-mt-24 pt-2 pb-4 border-b-2 border-orange-200/80 mb-6">
      <div className="border-l-4 border-[#EA580C] pl-4">
        {kicker && (
          <div className="text-xs font-bold tracking-wide text-[#C2410C] mb-1.5">
            {kicker}
          </div>
        )}
        <ClickTranslate
          es={es}
          hy={hy}
          variant="heading"
          esClassName="font-display text-2xl sm:text-3xl font-bold leading-snug"
        />
      </div>
    </div>
  );
}

export function StatusFeedback({ correct, textEs, textHy }: { correct: boolean; textEs: string; textHy: string }) {
  return (
    <div
      className={`mt-3 p-4 rounded-xl border animate-reveal ${
        correct
          ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
          : 'bg-rose-50/90 border-rose-300 text-rose-950'
      }`}
    >
      <div className="flex items-start gap-2.5">
        {correct ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
        )}
        <div className="space-y-2 flex-1">
          <div className="font-semibold text-sm">
            {correct ? 'Correcto — Ճիշտ է' : 'Incorrecto — Սխալ է'}
          </div>
          <ClickTranslate es={textEs} hy={textHy} showActions={false} />
        </div>
      </div>
    </div>
  );
}
