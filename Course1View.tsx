import React, { useState } from 'react';
import {
  RotateCcw,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  BookOpen,
  CheckSquare,
  Square,
} from 'lucide-react';
import {
  COURSE1_INTRO,
  SECTION1_SKILLS,
  READING_TEXT_1,
  SECTION4_VOCABULARY,
  SECTION5_SUMMARY_CONCEPTS,
  SECTION6_SUMMARY_STEPS,
  SECTION7_COMPREHENSION_QA,
  SECTION8_PARAGRAPH_ANALYSES,
  SECTION9_STARTERS,
  SECTION10_STRUCTURE,
  SECTION11_PERSON_CONVERSION,
  SECTION12_SUMMARY_MODELS,
  PART3_LITERATURA,
  PART4_GENRES,
  PART5_LANGUAGE,
  SECTION21_FIGURES,
  SECTION22_DISTINGUISH,
  PART7_EXAM_MODEL,
  PART8_EXAM_FIGURES,
  PART9_EX1_TRUE_FALSE,
  PART9_EX2_FIGURES_QUIZ,
  PART9_EX3_FILL_BLANKS,
  PART10_JUSTIFICATION,
  PART11_FINAL_REVIEW_QA,
  PART11_CALCULATOR_ITEMS,
  PART11_CALCULATOR_FIGURES,
  PART11_CHECKLIST,
} from '../data/course1Data';
import {
  ClickTranslate,
  AnswerReveal,
  BilingualTable,
  SectionHeading,
  StatusFeedback,
} from './StudyPrimitives';

const COURSE1_TOC = [
  { id: 'c1-s1', label: '1. ¿Qué debemos saber?' },
  { id: 'c1-p1', label: 'Parte I. Lectura (2–4)' },
  { id: 'c1-p2', label: 'Parte II. El resumen (5–12)' },
  { id: 'c1-p3', label: 'Parte III. Culta y Popular (13–15)' },
  { id: 'c1-p4', label: 'Parte IV. Géneros (16–18)' },
  { id: 'c1-p5', label: 'Parte V. Lenguaje literario (19–20)' },
  { id: 'c1-p6', label: 'Parte VI. Figuras literarias (21–22)' },
  { id: 'c1-p7', label: 'Parte VII. Modelo de examen (A–F)' },
  { id: 'c1-p8', label: 'Parte VIII. Figuras del examen' },
  { id: 'c1-p9', label: 'Parte IX. Práctica (Ej. 1–3)' },
  { id: 'c1-p10', label: 'Parte X. Justificar respuestas' },
  { id: 'c1-p11', label: 'Parte XI. Repaso y puntuación' },
];

function normalizeAnswer(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function Course1View() {
  const [showFullTranslation1, setShowFullTranslation1] = useState(false);

  const [tfAnswers, setTfAnswers] = useState<Record<number, boolean | undefined>>({});
  const [tfShowAllAnswers, setTfShowAllAnswers] = useState(false);

  const [mcAnswers, setMcAnswers] = useState<Record<number, number | undefined>>({});
  const [mcShowAllAnswers, setMcShowAllAnswers] = useState(false);

  const [fillInputs, setFillInputs] = useState<Record<number, string>>({});
  const [fillChecked, setFillChecked] = useState<Record<number, boolean>>({});
  const [fillShowAllAnswers, setFillShowAllAnswers] = useState(false);

  const [calcScores, setCalcScores] = useState<Record<string, number>>({
    A: 0,
    B: 0,
    C: 0,
    D: 0,
    E: 0,
    F: 0,
  });
  const [calcFigs, setCalcFigs] = useState<Record<string, boolean>>({});
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});

  const tfCorrectCount = PART9_EX1_TRUE_FALSE.filter((item) => tfAnswers[item.num] === item.answer).length;
  const mcAnsweredCount = Object.values(mcAnswers).filter((v) => v !== undefined).length;
  const mcCorrectCount = PART9_EX2_FIGURES_QUIZ.filter((item) => mcAnswers[item.num] === item.correctIndex).length;

  const totalTextPoints = Object.values(calcScores).reduce((a, b) => a + b, 0);
  const totalFigPoints = Object.values(calcFigs).filter(Boolean).length * 0.5;
  const totalExamPoints = totalTextPoints + totalFigPoints;
  const equiv10 = (totalExamPoints / 9) * 10;
  const checklistDone = Object.values(checklist).filter(Boolean).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 items-start">
      {/* Left Sticky TOC */}
      <aside className="hidden lg:block sticky top-24 bg-white border border-orange-200/80 rounded-xl p-4 shadow-xs">
        <div className="text-xs font-bold text-[#C2410C] mb-3 px-2">
          Índice · Partes I–XI
        </div>
        <nav className="space-y-0.5">
          {COURSE1_TOC.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="block px-2.5 py-1.5 text-xs font-medium text-[#44281B] hover:text-[#C2410C] hover:bg-[#FFF1E6] rounded-md transition-colors truncate"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </aside>

      {/* Main Content Column */}
      <div className="space-y-14 min-w-0">
        {/* Mobile TOC Jump Bar */}
        <div className="lg:hidden overflow-x-auto pb-2 -mx-1 px-1 flex gap-2">
          {COURSE1_TOC.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 hover:border-orange-400 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Course 1 Hero Intro */}
        <header className="bg-white border border-orange-200/90 border-t-4 border-t-[#EA580C] rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="text-xs font-bold tracking-wide text-[#C2410C]">
            Lengua Castellana — 1.º ESO · Partes I–XI
          </div>
          <ClickTranslate
            es={COURSE1_INTRO.titleEs}
            hy={COURSE1_INTRO.titleHy}
            variant="heading"
            esClassName="font-display text-2xl sm:text-3xl font-bold leading-snug"
          />
          <ClickTranslate
            es={COURSE1_INTRO.descEs}
            hy={COURSE1_INTRO.descHy}
          />
        </header>

        {/* Section 1 */}
        <section id="c1-s1" className="scroll-mt-24 space-y-5">
          <SectionHeading
            kicker="Sección 1"
            es="1. ¿Qué debemos saber para el examen?"
            hy="Ի՞նչ պետք է իմանանք քննության համար"
          />
          <BilingualTable
            headers={['Español', 'Հայերեն']}
            rows={SECTION1_SKILLS}
          />
        </section>

        {/* PARTE I */}
        <section id="c1-p1" className="scroll-mt-24 space-y-8">
          <SectionHeading
            kicker="PARTE I · ՄԱՍ I"
            es="PARTE I. COMPRENSIÓN LECTORA"
            hy="ՄԱՍ I. ՏԵՔՍՏԻ ԸՆԹԵՐՑՈՒՄ ԵՎ ԸՄԲՌՆՈՒՄ"
          />

          {/* Section 2 & 3: Reading Text */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="space-y-2 flex-1">
                <div className="text-xs font-semibold text-slate-500">
                  2. Texto para analizar · 3. Traducción del texto
                </div>
                <ClickTranslate
                  es={READING_TEXT_1.titleEs}
                  hy={READING_TEXT_1.titleHy}
                  esClassName="font-display text-2xl sm:text-3xl font-bold"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowFullTranslation1((v) => !v)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4" />
                <span>
                  {showFullTranslation1
                    ? 'Ocultar traducción — Թաքցնել թարգմանությունը'
                    : '3. Traducción completa — Ամբողջ թարգմանությունը'}
                </span>
              </button>
            </div>

            <div className="space-y-5">
              {READING_TEXT_1.paragraphs.map((p) => (
                <div key={p.num} className="space-y-2.5">
                  <div className="flex gap-3 items-start">
                    <span className="font-mono-num text-sm font-semibold text-slate-400 pt-4 w-7 shrink-0">
                      §{p.num}
                    </span>
                    <div className="flex-1">
                      <ClickTranslate
                        es={p.es}
                        hy={p.hy}
                        highlight={p.highlight}
                      />
                    </div>
                  </div>
                  {showFullTranslation1 && (
                    <div className="ml-10 px-5 py-4 bg-orange-50 border border-orange-200 rounded-xl text-lg text-slate-900 leading-relaxed animate-reveal">
                      {p.hy}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100">
              <ClickTranslate
                es={READING_TEXT_1.noteEs}
                hy={READING_TEXT_1.noteHy}
              />
            </div>
          </div>

          {/* Section 4: Vocabulary */}
          <div className="space-y-4">
            <ClickTranslate es="4. Vocabulario importante" hy="4. Կարևոր բառապաշար" esClassName="font-display text-2xl font-bold" showActions={false} />
            <BilingualTable
              headers={['Español', 'Հայերեն']}
              rows={SECTION4_VOCABULARY}
            />
          </div>
        </section>

        {/* PARTE II */}
        <section id="c1-p2" className="scroll-mt-24 space-y-10">
          <SectionHeading
            kicker="PARTE II · ՄԱՍ II"
            es="PARTE II. EL RESUMEN"
            hy="ՄԱՍ II. ՏԵՔՍՏԻ ԱՄՓՈՓՈՒՄ"
          />

          {/* Section 5 */}
          <div className="space-y-5">
            <ClickTranslate es="5. ¿Qué es un resumen?" hy="5. Ի՞նչ է ամփոփումը" esClassName="font-display text-2xl font-bold" showActions={false} />
            <ClickTranslate
              es={SECTION5_SUMMARY_CONCEPTS.defEs}
              hy={SECTION5_SUMMARY_CONCEPTS.defHy}
            />

            <div className="space-y-3">
              <ClickTranslate
                es="¿Cuál es la diferencia entre tema, idea principal y resumen?"
                hy="Ի՞նչ տարբերություն կա թեմայի, հիմնական գաղափարի և ամփոփման միջև։"
              />
              <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                      <th className="py-3 px-4 w-56">Concepto — Հասկացություն</th>
                      <th className="py-3 px-4">Ejemplo — Օրինակ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {SECTION5_SUMMARY_CONCEPTS.comparison.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-3.5 px-4 align-top">
                          <ClickTranslate es={row.conceptEs} hy={row.conceptHy} showActions={false} />
                        </td>
                        <td className="py-3.5 px-4 align-top">
                          <ClickTranslate es={row.exampleEs} hy={row.exampleHy} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Section 6 */}
          <div className="space-y-4">
            <ClickTranslate es="6. Los pasos para hacer un resumen" hy="6. Ամփոփում կազմելու քայլերը" esClassName="font-display text-2xl font-bold" showActions={false} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SECTION6_SUMMARY_STEPS.map((step) => (
                <div key={step.num} className="bg-white border border-slate-200 rounded-xl p-5 flex gap-4">
                  <div className="font-mono-num text-base font-bold text-orange-700 w-9 h-9 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0">
                    {step.num}
                  </div>
                  <div className="space-y-2.5 flex-1">
                    <ClickTranslate
                      es={step.titleEs}
                      hy={step.titleHy}
                      showActions={false}
                    />
                    <ClickTranslate es={step.descEs} hy={step.descHy} showActions={false} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 7: 10 Comprehension Questions */}
          <div className="space-y-4">
            <ClickTranslate es="7. Preguntas para comprender el texto" hy="7. Տեքստը հասկանալու հարցեր" esClassName="font-display text-2xl font-bold" showActions={false} />
            <div className="space-y-4">
              {SECTION7_COMPREHENSION_QA.map((item) => (
                <div key={item.id} className="bg-white border border-slate-200 rounded-xl p-5">
                  <ClickTranslate es={item.qEs} hy={item.qHy} />
                  <AnswerReveal aEs={item.aEs} aHy={item.aHy} />
                </div>
              ))}
            </div>
          </div>

          {/* Section 8: Paragraph-by-paragraph summary analysis */}
          <div className="space-y-4">
            <ClickTranslate
              es="8. Aprendemos a resumir cada párrafo"
              hy="8. Սովորում ենք ամփոփել յուրաքանչյուր պարբերությունը"
              esClassName="font-display text-2xl font-bold"
              showActions={false}
            />
            <div className="space-y-4">
              {SECTION8_PARAGRAPH_ANALYSES.map((p) => (
                <div key={p.num} className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="text-sm font-semibold text-orange-700">
                    Párrafo {p.num} · Պարբերություն {p.num}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-emerald-50/40 border border-emerald-200 rounded-xl space-y-2">
                      <div className="text-xs font-semibold text-emerald-800">Información principal · Հիմնական տեղեկություն</div>
                      <ClickTranslate es={p.principalEs} hy={p.principalHy} showActions={false} />
                    </div>
                    {p.secundariaEs && p.secundariaHy && (
                      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                        <div className="text-xs font-semibold text-slate-600">Información secundaria · Երկրորդական տեղեկություն</div>
                        <ClickTranslate es={p.secundariaEs} hy={p.secundariaHy} showActions={false} />
                      </div>
                    )}
                  </div>
                  {p.whyQEs && p.whyQHy && p.whyAEs && p.whyAHy && (
                    <div className="pt-2 border-t border-slate-100 space-y-2">
                      <ClickTranslate es={p.whyQEs} hy={p.whyQHy} showActions={false} />
                      <AnswerReveal aEs={p.whyAEs} aHy={p.whyAHy} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Section 9 */}
          <div className="space-y-4">
            <ClickTranslate es="9. ¿Cómo empezar a escribir un resumen?" hy="9. Ինչպե՞ս սկսել ամփոփումը։" esClassName="font-display text-2xl font-bold" showActions={false} />
            <ClickTranslate
              es="Muchas veces el alumno comprende el texto, pero no sabe cómo empezar a escribir. Podemos utilizar las siguientes estructuras."
              hy="Հաճախ աշակերտը հասկանում է տեքստը, բայց չգիտի, թե ինչպես սկսել գրել։ Կարող ենք օգտագործել հետևյալ կառուցվածքները։"
            />
            <BilingualTable headers={['Español', 'Հայերեն']} rows={SECTION9_STARTERS} />
          </div>

          {/* Section 10 */}
          <div className="space-y-4">
            <ClickTranslate es="10. La estructura del resumen" hy="10. Ամփոփման կառուցվածքը" esClassName="font-display text-2xl font-bold" showActions={false} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {SECTION10_STRUCTURE.map((part, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <div className="text-xs font-semibold text-orange-700">
                    {part.partEs} · {part.partHy}
                  </div>
                  <ClickTranslate es={part.qEs} hy={part.qHy} showActions={false} />
                  <div className="pt-2 border-t border-slate-100">
                    <ClickTranslate es={part.exEs} hy={part.exHy} showActions={false} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 11 */}
          <div className="space-y-4">
            <ClickTranslate es="11. Cambiar de primera a tercera persona" hy="11. Առաջին դեմքից անցում երրորդ դեմքի" esClassName="font-display text-2xl font-bold" showActions={false} />
            <ClickTranslate
              es="El texto original está narrado en primera persona, pero podemos escribir el resumen en tercera persona para presentar los acontecimientos de manera objetiva."
              hy="Բնօրինակ տեքստը պատմվում է առաջին դեմքով, սակայն ամփոփումը կարող ենք գրել երրորդ դեմքով՝ իրադարձությունները չեզոք ձևով ներկայացնելու համար։"
            />
            <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                    <th className="py-3 px-4">Texto original (1.ª persona)</th>
                    <th className="py-3 px-4">Resumen (3.ª persona)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {SECTION11_PERSON_CONVERSION.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-3 px-4 align-top">
                        <ClickTranslate es={row.origEs} hy={row.origHy} showActions={false} />
                      </td>
                      <td className="py-3 px-4 align-top">
                        <ClickTranslate es={row.sumEs} hy={row.sumHy} showActions={false} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ClickTranslate
              es="También podemos utilizar el presente para resumir un texto literario. Lo importante es mantener la coherencia de los tiempos verbales."
              hy="Գրական տեքստն ամփոփելիս կարող ենք նաև օգտագործել ներկա ժամանակը։ Կարևոր է պահպանել ժամանակաձևերի համապատասխանությունը։"
            />
          </div>

          {/* Section 12 */}
          <div className="space-y-4">
            <ClickTranslate es="12. Tres modelos de resumen" hy="12. Ամփոփման երեք օրինակ" esClassName="font-display text-2xl font-bold" showActions={false} />
            <div className="space-y-4">
              {SECTION12_SUMMARY_MODELS.map((m, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl p-5 border space-y-3 ${
                    m.recommended ? 'bg-orange-50/40 border-orange-300' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-semibold text-slate-900">
                      {m.titleEs} · <span className="text-orange-800">{m.titleHy}</span>
                    </div>
                    {m.recommended && (
                      <span className="text-xs font-semibold text-orange-700 whitespace-nowrap">
                        Recomendado para el examen
                      </span>
                    )}
                  </div>
                  <ClickTranslate es={m.es} hy={m.hy} />
                </div>
              ))}
            </div>
            <ClickTranslate
              es="Para este examen, el segundo modelo es una buena opción: es claro, breve y recoge las ideas esenciales."
              hy="Այս քննության համար երկրորդ տարբերակը լավ ընտրություն է․ այն հստակ է, համառոտ և ներառում է հիմնական գաղափարները։"
            />
          </div>
        </section>

        {/* PARTE III */}
        <section id="c1-p3" className="scroll-mt-24 space-y-8">
          <SectionHeading
            kicker="PARTE III · ՄԱՍ III"
            es="PARTE III. LITERATURA CULTA Y POPULAR"
            hy="ՄԱՍ III. ՀԵՂԻՆԱԿԱՅԻՆ ԵՎ ԺՈՂՈՎՐԴԱԿԱՆ ԳՐԱԿԱՆՈՒԹՅՈՒՆ"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 13 Culta */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <ClickTranslate
                es="13. ¿Qué es la literatura culta?"
                hy="13. Ի՞նչ է հեղինակային գրականությունը։"
                esClassName="font-display text-2xl font-bold"
                showActions={false}
              />
              <ClickTranslate es={PART3_LITERATURA.culta.defEs} hy={PART3_LITERATURA.culta.defHy} />
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <div className="text-xs font-semibold text-slate-500">Características · Առանձնահատկություններ</div>
                <div className="space-y-2">
                  {PART3_LITERATURA.culta.features.map((f, i) => (
                    <ClickTranslate key={i} es={f.es} hy={f.hy} showActions={false} />
                  ))}
                </div>
              </div>
              <div className="pt-2 border-t border-slate-100 space-y-2">
                <div className="text-xs font-semibold text-slate-500">Ejemplos · Օրինակներ</div>
                <ClickTranslate es={PART3_LITERATURA.culta.examplesEs} hy={PART3_LITERATURA.culta.examplesHy} showActions={false} />
              </div>
            </div>

            {/* 14 Popular */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <ClickTranslate
                es="14. ¿Qué es la literatura popular?"
                hy="14. Ի՞նչ է ժողովրդական գրականությունը։"
                esClassName="font-display text-2xl font-bold"
                showActions={false}
              />
              <ClickTranslate es={PART3_LITERATURA.popular.defEs} hy={PART3_LITERATURA.popular.defHy} />
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <div className="text-xs font-semibold text-slate-500">Características · Առանձնահատկություններ</div>
                <div className="space-y-2">
                  {PART3_LITERATURA.popular.features.map((f, i) => (
                    <ClickTranslate key={i} es={f.es} hy={f.hy} showActions={false} />
                  ))}
                </div>
              </div>
              <div className="pt-2 border-t border-slate-100 space-y-2">
                <div className="text-xs font-semibold text-slate-500">Ejemplos · Օրինակներ</div>
                <ClickTranslate es={PART3_LITERATURA.popular.examplesEs} hy={PART3_LITERATURA.popular.examplesHy} showActions={false} />
              </div>
            </div>
          </div>

          {/* 15 Differences + Examples QA */}
          <div className="space-y-4">
            <ClickTranslate es="15. Diferencias principales" hy="15. Հիմնական տարբերությունները" esClassName="font-display text-2xl font-bold" showActions={false} />
            <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                    <th className="py-3 px-4">Literatura culta</th>
                    <th className="py-3 px-4">Literatura popular</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {PART3_LITERATURA.differences.map((d, idx) => (
                    <tr key={idx}>
                      <td className="py-3 px-4 align-top">
                        <ClickTranslate es={d.cultaEs} hy={d.cultaHy} showActions={false} />
                      </td>
                      <td className="py-3 px-4 align-top">
                        <ClickTranslate es={d.popEs} hy={d.popHy} showActions={false} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ClickTranslate es={PART3_LITERATURA.noteEs} hy={PART3_LITERATURA.noteHy} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PART3_LITERATURA.examplesQA.map((ex, i) => (
                <div key={ex.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <div className="text-xs font-semibold text-orange-700">Ejemplo {i + 1}</div>
                  <ClickTranslate es={ex.quoteEs} hy={ex.quoteHy} />
                  <ClickTranslate es={ex.qEs} hy={ex.qHy} showActions={false} />
                  <AnswerReveal aEs={ex.aEs} aHy={ex.aHy} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PARTE IV */}
        <section id="c1-p4" className="scroll-mt-24 space-y-8">
          <SectionHeading
            kicker="PARTE IV · ՄԱՍ IV"
            es="PARTE IV. LOS GÉNEROS LITERARIOS"
            hy="ՄԱՍ IV. ԳՐԱԿԱՆ ԺԱՆՐԵՐ"
          />

          {/* Section 16 */}
          <div className="space-y-4">
            <ClickTranslate es="16. Los tres géneros literarios principales" hy="16. Երեք հիմնական գրական ժանրերը" esClassName="font-display text-2xl font-bold" showActions={false} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PART4_GENRES.cards.map((card, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden border-b border-slate-100">
                    <img
                      src={card.image}
                      alt={card.titleEs}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-3 flex-1 flex flex-col">
                    <ClickTranslate es={card.titleEs} hy={card.titleHy} esClassName="font-display text-xl font-bold" showActions={false} />
                    <ClickTranslate es={card.descEs} hy={card.descHy} showActions={false} />
                    <div className="pt-2 mt-auto border-t border-slate-100">
                      <ClickTranslate es={card.examplesEs} hy={card.examplesHy} showActions={false} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 17 */}
          <div className="space-y-5">
            <ClickTranslate es="17. ¿Cómo reconocer el género narrativo?" hy="17. Ինչպե՞ս ճանաչել պատմողական ժանրը։" esClassName="font-display text-2xl font-bold" showActions={false} />
            <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                    <th className="py-3 px-4">Elemento</th>
                    <th className="py-3 px-4">Explicación</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {PART4_GENRES.narrativeElements.map((el, i) => (
                    <tr key={i}>
                      <td className="py-3 px-4 font-bold text-lg text-slate-900 align-top">{el.elemEs}</td>
                      <td className="py-3 px-4 align-top">
                        <ClickTranslate es={el.expEs} hy={el.hy} showActions={false} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-3">
              <ClickTranslate es="Analizamos nuestro texto" hy="Վերլուծում ենք մեր տեքստը" esClassName="font-display text-xl font-bold" showActions={false} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PART4_GENRES.textAnalysisQA.map((q) => (
                  <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5">
                    <ClickTranslate es={q.qEs} hy={q.qHy} showActions={false} />
                    <AnswerReveal aEs={q.aEs} aHy={q.aHy} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 18 */}
          <div className="space-y-4">
            <ClickTranslate es="18. Tipos de narrador" hy="18. Պատմողի տեսակները" esClassName="font-display text-2xl font-bold" showActions={false} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PART4_GENRES.narrators.map((n, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <ClickTranslate es={n.titleEs} hy={n.titleHy} showActions={false} />
                  <ClickTranslate es={n.descEs} hy={n.descHy} showActions={false} />
                  <div className="pt-2 border-t border-slate-100">
                    <ClickTranslate es={n.exEs} hy={n.exHy} showActions={false} />
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <ClickTranslate es={PART4_GENRES.narratorQA.qEs} hy={PART4_GENRES.narratorQA.qHy} />
              <AnswerReveal aEs={PART4_GENRES.narratorQA.aEs} aHy={PART4_GENRES.narratorQA.aHy} />
            </div>
          </div>
        </section>

        {/* PARTE V */}
        <section id="c1-p5" className="scroll-mt-24 space-y-8">
          <SectionHeading
            kicker="PARTE V · ՄԱՍ V"
            es="PARTE V. EL LENGUAJE LITERARIO"
            hy="ՄԱՍ V. ԳԵՂԱՐՎԵՍՏԱԿԱՆ ԼԵԶՈՒ"
          />

          <div className="space-y-4">
            <ClickTranslate es="19. ¿Qué es el lenguaje literario?" hy="19. Ի՞նչ է գեղարվեստական լեզուն։" esClassName="font-display text-2xl font-bold" showActions={false} />
            <ClickTranslate es={PART5_LANGUAGE.defEs} hy={PART5_LANGUAGE.defHy} />
            <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                    <th className="py-3 px-4">Lenguaje cotidiano · Առօրյա</th>
                    <th className="py-3 px-4">Lenguaje literario · Գեղարվեստական</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {PART5_LANGUAGE.comparisons.map((row, i) => (
                    <tr key={i}>
                      <td className="py-3 px-4 align-top">
                        <ClickTranslate es={row.cotEs} hy={row.cotHy} showActions={false} />
                      </td>
                      <td className="py-3 px-4 align-top">
                        <ClickTranslate es={row.litEs} hy={row.litHy} showActions={false} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <ClickTranslate es="20. Sentido literal y sentido figurado" hy="20. Ուղիղ և փոխաբերական իմաստ" esClassName="font-display text-2xl font-bold" showActions={false} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <div className="text-xs font-semibold text-slate-600">Sentido literal · Ուղիղ իմաստ</div>
                <ClickTranslate es={PART5_LANGUAGE.literal.defEs} hy={PART5_LANGUAGE.literal.defHy} showActions={false} />
                <ClickTranslate es={PART5_LANGUAGE.literal.exEs} hy={PART5_LANGUAGE.literal.exHy} showActions={false} />
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <div className="text-xs font-semibold text-orange-700">Sentido figurado · Փոխաբերական իմաստ</div>
                <ClickTranslate es={PART5_LANGUAGE.figurado.defEs} hy={PART5_LANGUAGE.figurado.defHy} showActions={false} />
                <ClickTranslate es={PART5_LANGUAGE.figurado.exEs} hy={PART5_LANGUAGE.figurado.exHy} showActions={false} />
                <ClickTranslate es={PART5_LANGUAGE.figurado.meaningEs} hy={PART5_LANGUAGE.figurado.meaningHy} showActions={false} />
              </div>
            </div>
            <ClickTranslate
              es="¿Cómo explicar una expresión figurada en el examen?"
              hy="Ինչպե՞ս բացատրել փոխաբերական արտահայտությունը քննության ժամանակ։"
              showActions={false}
            />
            <BilingualTable headers={['Español', 'Հայերեն']} rows={PART5_LANGUAGE.explainStructures} />
          </div>
        </section>

        {/* PARTE VI */}
        <section id="c1-p6" className="scroll-mt-24 space-y-8">
          <SectionHeading
            kicker="PARTE VI · ՄԱՍ VI"
            es="PARTE VI. FIGURAS LITERARIAS"
            hy="ՄԱՍ VI. ԳԵՂԱՐՎԵՍՏԱԿԱՆ ԱՐՏԱՀԱՅՏՉԱՄԻՋՈՑՆԵՐ"
          />

          <div className="space-y-4">
            <ClickTranslate es="21. Figuras literarias que debemos conocer" hy="21. Գեղարվեստական արտահայտչամիջոցներ" esClassName="font-display text-2xl font-bold" showActions={false} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SECTION21_FIGURES.map((fig) => (
                <div key={fig.num} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <ClickTranslate
                    es={`${fig.num}. ${fig.nameEs}`}
                    hy={fig.nameHy}
                    esClassName="font-display text-2xl font-bold"
                    showActions={false}
                  />
                  <ClickTranslate es={fig.defEs} hy={fig.defHy} showActions={false} />
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                    <div className="text-xs font-semibold text-slate-600">Ejemplo · Օրինակ</div>
                    <ClickTranslate es={fig.exampleEs} hy={fig.exampleHy} showActions={false} />
                    {fig.extraNoteEs && <div className="text-sm text-slate-700 pt-1">{fig.extraNoteEs}</div>}
                  </div>
                  <div className="space-y-2 pt-1">
                    <div className="text-xs font-semibold text-orange-700">Justificación · Հիմնավորում</div>
                    <ClickTranslate es={fig.justEs} hy={fig.justHy} showActions={false} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <ClickTranslate
              es="22. ¿Cómo distinguir las figuras que se parecen?"
              hy="22. Ինչպե՞ս տարբերել նման արտահայտչամիջոցները։"
              esClassName="font-display text-2xl font-bold"
              showActions={false}
            />
            <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                    <th className="py-3 px-4">Figura literaria</th>
                    <th className="py-3 px-4">Ejemplo</th>
                    <th className="py-3 px-4">Cómo reconocerla (Հայերեն)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {SECTION22_DISTINGUISH.map((r, i) => (
                    <tr key={i}>
                      <td className="py-3 px-4 font-bold text-lg text-slate-900">{r.fig}</td>
                      <td className="py-3 px-4">
                        <ClickTranslate es={r.ex} hy={r.keyHy} showActions={false} />
                      </td>
                      <td className="py-3 px-4 text-base text-slate-800">{r.keyHy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* PARTE VII */}
        <section id="c1-p7" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="PARTE VII · ՄԱՍ VII"
            es="PARTE VII. MODELO DE EXAMEN CON RESPUESTAS"
            hy="ՄԱՍ VII. ՔՆՆՈՒԹՅԱՆ ՕՐԻՆԱԿ ՊԱՏԱՍԽԱՆՆԵՐՈՎ"
          />
          <ClickTranslate
            es="Ahora vamos a responder a todas las preguntas que aparecen en las fotografías del examen, utilizando nuestro nuevo texto."
            hy="Այժմ պատասխանենք քննության լուսանկարներում ներկայացված բոլոր հարցերին՝ մեր նոր տեքստի հիման վրա։"
          />

          <div className="space-y-6">
            {PART7_EXAM_MODEL.map((q) => (
              <div key={q.letter} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <ClickTranslate
                      es={`${q.letter}) ${q.qEs}`}
                      hy={q.qHy}
                      esClassName="font-display text-2xl font-bold"
                    />
                  </div>
                  <span className="font-mono-num text-sm font-semibold text-slate-500 whitespace-nowrap shrink-0 pt-2">
                    ({q.points})
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                    <div className="text-xs font-semibold text-slate-600">¿Qué debemos hacer? · Ի՞նչ պետք է անել</div>
                    <ClickTranslate es={q.whatToDoEs} hy={q.whatToDoHy} showActions={false} />
                  </div>
                  {q.howToStartEs && q.howToStartHy && (
                    <div className="p-4 bg-orange-50/50 border border-orange-200 rounded-xl space-y-2">
                      <div className="text-xs font-semibold text-orange-800">Cómo empezar · Ինչպես սկսել</div>
                      <ClickTranslate es={q.howToStartEs} hy={q.howToStartHy} showActions={false} />
                    </div>
                  )}
                </div>

                {q.answerEs && q.answerHy && (
                  <AnswerReveal aEs={q.answerEs} aHy={q.answerHy} />
                )}

                {q.subBlocks && (
                  <div className="space-y-4">
                    {q.subBlocks.map((sb, idx) => (
                      <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                        <div className="text-xs font-semibold text-orange-800">
                          {sb.titleEs} · {sb.titleHy}
                        </div>
                        <ClickTranslate es={sb.quoteEs} hy={sb.quoteHy} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {sb.subQs.map((sq, j) => (
                            <div key={j} className="p-3 bg-white border border-slate-200 rounded-xl">
                              <ClickTranslate es={sq.qEs} hy={sq.qHy} showActions={false} />
                              <AnswerReveal aEs={sq.aEs} aHy={sq.aHy} />
                            </div>
                          ))}
                        </div>
                        <AnswerReveal aEs={sb.answerEs} aHy={sb.answerHy} label={`Ver respuesta (${sb.titleEs}) — Տեսնել պատասխանը`} />
                      </div>
                    ))}
                  </div>
                )}

                {q.extraQuestions && (
                  <div className="space-y-3 pt-2 border-t border-slate-100">
                    {q.extraQuestions.map((eq, i) => (
                      <div key={i} className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                        <ClickTranslate es={eq.qEs} hy={eq.qHy} showActions={false} />
                        <AnswerReveal aEs={eq.aEs} aHy={eq.aHy} />
                      </div>
                    ))}
                  </div>
                )}

                {q.rememberEs && q.rememberHy && (
                  <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl space-y-2">
                    <div className="text-xs font-semibold text-amber-900">¿Qué debemos recordar? · Ի՞նչ պետք է հիշել</div>
                    <ClickTranslate es={q.rememberEs} hy={q.rememberHy} showActions={false} />
                  </div>
                )}

                {q.errors && (
                  <div className="space-y-3 pt-2 border-t border-slate-100">
                    <div className="text-xs font-semibold text-rose-800">Errores que debemos evitar · Սխալներ, որոնցից պետք է խուսափել</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {q.errors.map((err, i) => (
                        <div key={i} className="p-4 bg-rose-50/50 border border-rose-200 rounded-xl space-y-2.5">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800">
                            <XCircle className="w-4 h-4 shrink-0" />
                            <span>Incorrecto · Սխալ</span>
                          </div>
                          <ClickTranslate es={err.wrongEs} hy={err.wrongHy} showActions={false} />
                          <ClickTranslate es={err.whyEs} hy={err.whyHy} showActions={false} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* PARTE VIII */}
        <section id="c1-p8" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="PARTE VIII · ՄԱՍ VIII (3 puntos)"
            es="PARTE VIII. FIGURAS LITERARIAS DEL EXAMEN"
            hy="ՄԱՍ VIII. ՔՆՆՈՒԹՅԱՆ ԳԵՂԱՐՎԵՍՏԱԿԱՆ ԱՐՏԱՀԱՅՏՉԱՄԻՋՈՑՆԵՐԸ"
          />
          <ClickTranslate
            es="Busca las figuras literarias de las siguientes frases. (3 puntos)"
            hy="Գտի՛ր հետևյալ նախադասություններում օգտագործված գեղարվեստական արտահայտչամիջոցները։ Սրանք հենց քննության լուսանկարում ներկայացված նախադասություններն են։"
          />

          <div className="space-y-4">
            {PART8_EXAM_FIGURES.map((item) => (
              <div key={item.num} className="bg-white border border-slate-200 rounded-xl p-5">
                <ClickTranslate
                  es={`${item.num}. ${item.sentenceEs}`}
                  hy={item.sentenceHy}
                />
                <AnswerReveal
                  aEs={`${item.figureEs}. Justificación: ${item.justEs}`}
                  aHy={`${item.figureHy}։ Հիմնավորում․ ${item.justHy}`}
                  extraNoteEs={item.altNoteEs}
                  extraNoteHy={item.altNoteHy}
                >
                  {item.normalOrderEs && (
                    <div className="pt-2 border-t border-slate-100 text-base text-slate-700">
                      <span className="font-semibold">Orden habitual (Սովորական շարադասություն):</span> {item.normalOrderEs}
                    </div>
                  )}
                </AnswerReveal>
              </div>
            ))}
          </div>
          <ClickTranslate
            es="En las frases 2 y 5 pueden existir interpretaciones adicionales. No disponemos de la plantilla oficial de corrección del profesor."
            hy="2-րդ և 5-րդ նախադասություններում հնարավոր են նաև այլ մեկնաբանություններ։ Ուսուցչի պաշտոնական պատասխանների տարբերակը չունենք։"
          />
        </section>

        {/* PARTE IX */}
        <section id="c1-p9" className="scroll-mt-24 space-y-10">
          <SectionHeading
            kicker="PARTE IX · ՄԱՍ IX"
            es="PARTE IX. PRÁCTICA ADICIONAL"
            hy="ՄԱՍ IX. ԼՐԱՑՈՒՑԻՉ ՎԱՐԺՈՒԹՅՈՒՆՆԵՐ"
          />

          {/* Ejercicio 1 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="space-y-2 flex-1">
                <ClickTranslate
                  es="Ejercicio 1. Verdadero o falso"
                  hy="Վարժություն 1. Ճիշտ է, թե սխալ"
                  esClassName="font-display text-2xl font-bold"
                  showActions={false}
                />
                <div className="text-xs font-medium text-slate-500">
                  Justifica cada respuesta · Հիմնավորի՛ր յուրաքանչյուր պատասխանը
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="font-mono-num text-base font-bold text-orange-700">
                  {tfCorrectCount} / {PART9_EX1_TRUE_FALSE.length}
                </div>
                <button
                  type="button"
                  onClick={() => setTfShowAllAnswers((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {tfShowAllAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>
                    {tfShowAllAnswers
                      ? 'Ocultar respuestas — Թաքցնել պատասխանները'
                      : 'Ver respuestas — Տեսնել պատասխանները'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTfAnswers({});
                    setTfShowAllAnswers(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Volver a empezar — Սկսել նորից</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {PART9_EX1_TRUE_FALSE.map((item) => {
                const chosen = tfAnswers[item.num];
                const isCorrect = chosen === item.answer;
                return (
                  <div key={item.num} className="p-4 border border-slate-200 rounded-xl space-y-3">
                    <ClickTranslate es={`${item.num}. ${item.es}`} hy={item.hy} />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setTfAnswers((prev) => ({ ...prev, [item.num]: true }))}
                        className={`px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                          chosen === true
                            ? item.answer === true
                              ? 'bg-emerald-700 text-white border-emerald-700'
                              : 'bg-rose-700 text-white border-rose-700'
                            : 'bg-white text-slate-800 border-slate-300 hover:border-orange-500'
                        }`}
                      >
                        Verdadero — Ճիշտ
                      </button>
                      <button
                        type="button"
                        onClick={() => setTfAnswers((prev) => ({ ...prev, [item.num]: false }))}
                        className={`px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                          chosen === false
                            ? item.answer === false
                              ? 'bg-emerald-700 text-white border-emerald-700'
                              : 'bg-rose-700 text-white border-rose-700'
                            : 'bg-white text-slate-800 border-slate-300 hover:border-orange-500'
                        }`}
                      >
                        Falso — Սխալ
                      </button>
                    </div>
                    {(chosen !== undefined || tfShowAllAnswers) && (
                      <StatusFeedback
                        correct={chosen !== undefined ? isCorrect : true}
                        textEs={item.justEs}
                        textHy={item.justHy}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ejercicio 2 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="space-y-2 flex-1">
                <ClickTranslate
                  es="Ejercicio 2. Identifica la figura literaria"
                  hy="Վարժություն 2. Որոշի՛ր արտահայտչամիջոցը"
                  esClassName="font-display text-2xl font-bold"
                  showActions={false}
                />
                <div className="text-xs text-slate-600 font-mono-num">
                  Puntuación — Միավորներ: {mcCorrectCount} / 10 · {mcAnsweredCount} de 10 contestadas
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMcShowAllAnswers((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {mcShowAllAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>
                    {mcShowAllAnswers
                      ? 'Ocultar respuestas — Թաքցնել պատասխանները'
                      : 'Ver respuestas — Տեսնել պատասխանները'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMcAnswers({});
                    setMcShowAllAnswers(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Repetir ejercicio — Կրկնել վարժությունը</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {PART9_EX2_FIGURES_QUIZ.map((q) => {
                const selected = mcAnswers[q.num];
                return (
                  <div key={q.num} className="p-4 border border-slate-200 rounded-xl space-y-3">
                    <ClickTranslate es={`${q.num}. ${q.es}`} hy={q.hy} />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, idx) => {
                        const isSelected = selected === idx;
                        const isRight = idx === q.correctIndex;
                        let style = 'bg-white border-slate-300 text-slate-800 hover:border-orange-500';
                        if (selected !== undefined || mcShowAllAnswers) {
                          if (isRight) {
                            style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                          } else if (isSelected && !isRight) {
                            style = 'bg-rose-50 border-rose-500 text-rose-950';
                          }
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setMcAnswers((prev) => ({ ...prev, [q.num]: idx }))}
                            className={`px-4 py-3 text-left text-sm rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-2 ${style}`}
                          >
                            <span>
                              {opt.es} — <span className="text-slate-600">{opt.hy}</span>
                            </span>
                            {(selected !== undefined || mcShowAllAnswers) && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                            )}
                            {selected === idx && !isRight && (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ejercicio 3 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="flex-1">
                <ClickTranslate
                  es="Ejercicio 3. Completa las respuestas"
                  hy="Վարժություն 3. Լրացրո՛ւ պատասխանները"
                  esClassName="font-display text-2xl font-bold"
                  showActions={false}
                />
              </div>
              <button
                type="button"
                onClick={() => setFillShowAllAnswers((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                {fillShowAllAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>
                  {fillShowAllAnswers
                    ? 'Ocultar respuestas — Թաքցնել պատասխանները'
                    : 'Ver respuestas — Տեսնել պատասխանները'}
                </span>
              </button>
            </div>

            <div className="space-y-4">
              {PART9_EX3_FILL_BLANKS.map((item) => {
                const val = fillInputs[item.num] || '';
                const checked = fillChecked[item.num];
                const isRight = item.accepted.map(normalizeAnswer).includes(normalizeAnswer(val));
                return (
                  <div key={item.num} className="p-4 border border-slate-200 rounded-xl space-y-3">
                    <ClickTranslate
                      es={`${item.num}. ${item.beforeEs}______${item.afterEs}`}
                      hy={item.hy}
                    />
                    <div className="flex flex-wrap items-center gap-2.5">
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => {
                          setFillInputs((prev) => ({ ...prev, [item.num]: e.target.value }));
                          setFillChecked((prev) => ({ ...prev, [item.num]: false }));
                        }}
                        placeholder="Escribe la palabra en español…"
                        className="px-4 py-2.5 text-base bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-orange-600 w-64"
                      />
                      <button
                        type="button"
                        onClick={() => setFillChecked((prev) => ({ ...prev, [item.num]: true }))}
                        className="px-5 py-2.5 text-sm font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Comprobar
                      </button>
                    </div>
                    {(checked || fillShowAllAnswers) && (
                      <StatusFeedback
                        correct={checked ? isRight : true}
                        textEs={`Respuesta correcta: ${item.displayAnswerEs}`}
                        textHy={`Ճիշտ պատասխան՝ ${item.displayAnswerHy}`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* PARTE X */}
        <section id="c1-p10" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="PARTE X · ՄԱՍ X"
            es="PARTE X. CÓMO JUSTIFICAR UNA RESPUESTA"
            hy="ՄԱՍ X. ԻՆՉՊԵ՞Ս ՀԻՄՆԱՎՈՐԵԼ ՊԱՏԱՍԽԱՆԸ"
          />

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="text-xs font-semibold text-orange-700">
              La regla más importante del examen · Քննության ամենակարևոր կանոնը
            </div>
            <ClickTranslate es={PART10_JUSTIFICATION.ruleEs} hy={PART10_JUSTIFICATION.ruleHy} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PART10_JUSTIFICATION.formula.map((f, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
                <div className="text-xs font-semibold text-orange-700">
                  {i + 1}. {f.stepEs} · {f.stepHy}
                </div>
                <ClickTranslate es={f.textEs} hy={f.textHy} showActions={false} />
              </div>
            ))}
          </div>

          <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                  <th className="py-3 px-4">Incompleta — Թերի</th>
                  <th className="py-3 px-4">Completa — Ամբողջական</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PART10_JUSTIFICATION.compare.map((row, idx) => (
                  <tr key={idx}>
                    <td className="py-3 px-4 text-rose-800 text-base font-medium align-top">
                      <span className="inline-flex items-center gap-1.5">
                        <XCircle className="w-4 h-4 shrink-0" />
                        <span>{row.incEs}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 align-top">
                      <ClickTranslate es={row.compEs} hy={row.compHy} showActions={false} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3">
            <ClickTranslate
              es="Palabras útiles para construir respuestas"
              hy="Պատասխաններ կազմելու համար օգտակար բառեր"
              esClassName="font-display text-2xl font-bold"
              showActions={false}
            />
            <BilingualTable headers={['Español', 'Հայերեն']} rows={PART10_JUSTIFICATION.usefulWords} />
          </div>
        </section>

        {/* PARTE XI */}
        <section id="c1-p11" className="scroll-mt-24 space-y-8">
          <SectionHeading
            kicker="PARTE XI · ՄԱՍ XI"
            es="PARTE XI. REPASO FINAL ANTES DEL EXAMEN"
            hy="ՄԱՍ XI. ՎԵՐՋՆԱԿԱՆ ԿՐԿՆՈՒԹՅՈՒՆ ՔՆՆՈՒԹՅՈՒՆԻՑ ԱՌԱՋ"
          />

          <ClickTranslate
            es="El alumno debe ser capaz de responder a estas preguntas sin consultar el texto."
            hy="Այս հարցերին աշակերտը պետք է կարողանա պատասխանել նաև առանց տեքստին նայելու։"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PART11_FINAL_REVIEW_QA.map((q) => (
              <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5">
                <ClickTranslate es={q.qEs} hy={q.qHy} />
                <AnswerReveal aEs={q.aEs} aHy={q.aHy} />
              </div>
            ))}
          </div>

          {/* Score Calculator */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="space-y-2 flex-1">
                <ClickTranslate
                  es="Evaluación final · Calculadora de puntuación"
                  hy="Վերջնական գնահատում · Միավորների հաշվարկ"
                  esClassName="font-display text-2xl font-bold"
                  showActions={false}
                />
                <ClickTranslate
                  es="En las fotografías del examen aparecen seis preguntas sobre el texto, que suman 6 puntos, y un ejercicio de figuras literarias que vale 3 puntos."
                  hy="Քննության լուսանկարներում ներկայացված են տեքստի վերաբերյալ վեց հարց՝ ընդհանուր 6 միավոր, և գեղարվեստական արտահայտչամիջոցների առաջադրանք՝ 3 միավոր։"
                  showActions={false}
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  setCalcScores({ A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 });
                  setCalcFigs({});
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar — Զրոյացնել</span>
              </button>
            </div>

            {/* Live Tally */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="text-xs font-semibold text-slate-600">Puntos obtenidos</div>
                <div className="font-mono-num text-3xl font-bold text-slate-900 mt-1">
                  {totalExamPoints.toFixed(1)} <span className="text-base text-slate-400">/ 9</span>
                </div>
              </div>
              <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl">
                <div className="text-xs font-semibold text-orange-800">Equivalencia sobre 10</div>
                <div className="font-mono-num text-3xl font-bold text-orange-950 mt-1">
                  {equiv10.toFixed(1)} <span className="text-base text-orange-600">/ 10</span>
                </div>
              </div>
            </div>

            {/* Sliders A-F */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PART11_CALCULATOR_ITEMS.map((item) => {
                const score = calcScores[item.id] ?? 0;
                return (
                  <div key={item.id} className="p-3.5 border border-slate-200 rounded-xl space-y-2">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-semibold text-slate-900">
                        {item.labelEs} <span className="text-xs font-normal text-slate-500">· {item.labelHy}</span>
                      </span>
                      <span className="font-mono-num text-xs font-bold text-orange-700 whitespace-nowrap">
                        {score.toFixed(1)} / 1
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.25}
                      value={score}
                      onChange={(e) =>
                        setCalcScores((prev) => ({ ...prev, [item.id]: parseFloat(e.target.value) }))
                      }
                      aria-label={item.labelEs}
                      className="w-full accent-orange-600 cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>

            {/* 6 Figuras checkboxes */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-600">
                Figuras literarias — Գեղարվեստական արտահայտչամիջոցներ (+0,5)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {PART11_CALCULATOR_FIGURES.map((fig) => {
                  const active = Boolean(calcFigs[fig.id]);
                  return (
                    <button
                      key={fig.id}
                      type="button"
                      onClick={() => setCalcFigs((prev) => ({ ...prev, [fig.id]: !prev[fig.id] }))}
                      className={`p-3 rounded-lg border text-left text-xs font-medium flex items-center gap-2.5 transition-colors cursor-pointer ${
                        active
                          ? 'bg-orange-50 border-orange-400 text-orange-950'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {active ? (
                        <CheckSquare className="w-4 h-4 text-orange-600 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <span>
                        {fig.labelEs} · <span className="text-slate-500">{fig.labelHy}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <ClickTranslate
              es="La evaluación es orientativa. Las páginas enviadas muestran 9 puntos en total. Para practicar, hemos asignado 0,5 puntos a cada figura literaria; no conocemos el criterio exacto de corrección ni la puntuación de otras posibles páginas."
              hy="Գնահատումը մոտավոր է։ Ուղարկված էջերում ընդհանուր նշված է 9 միավոր։ Վարժության համար յուրաքանչյուր գեղարվեստական արտահայտչամիջոցին հատկացրել ենք 0,5 միավոր։ Ուսուցչի գնահատման ճշգրիտ չափանիշները և հնարավոր մյուս էջերի միավորները հայտնի չեն։"
            />
          </div>

          {/* Checklist */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-100">
              <div className="flex-1">
                <ClickTranslate
                  es="Lista de comprobación"
                  hy="Քննությունից առաջ ստուգման ցանկ"
                  esClassName="font-display text-2xl font-bold"
                  showActions={false}
                />
              </div>
              <span className="font-mono-num text-sm font-bold text-orange-700">
                Preparación — Պատրաստվածություն: {checklistDone} / {PART11_CHECKLIST.length}
              </span>
            </div>
            <div className="space-y-3">
              {PART11_CHECKLIST.map((item, idx) => {
                const done = Boolean(checklist[idx]);
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border flex items-start gap-3 transition-colors ${
                      done ? 'bg-emerald-50/50 border-emerald-300' : 'bg-white border-slate-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                      aria-label={item.es}
                      className="pt-3 cursor-pointer shrink-0"
                    >
                      {done ? (
                        <CheckSquare className="w-5 h-5 text-emerald-700" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-400" />
                      )}
                    </button>
                    <div className="flex-1">
                      <ClickTranslate es={item.es} hy={item.hy} showActions={false} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-100">
              <ClickTranslate
                es="Lo más importante no es memorizar las respuestas de un solo texto, sino aprender a construirlas de forma autónoma. En el examen pueden aparecer otros personajes y otra historia, pero el método de análisis será el mismo."
                hy="Ամենակարևորը ոչ թե մեկ տեքստի պատասխաններն անգիր սովորելն է, այլ ինքնուրույն պատասխաններ կազմել կարողանալը։ Քննության ժամանակ կարող են լինել այլ հերոսներ և այլ պատմություն, սակայն վերլուծության մեթոդը կմնա նույնը։"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
