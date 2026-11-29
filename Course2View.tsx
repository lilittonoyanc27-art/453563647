import React, { useState } from 'react';
import { Eye, EyeOff, RotateCcw, CheckCircle2, XCircle, BookOpen } from 'lucide-react';
import {
  COURSE2_INTRO,
  TEMARIO_LIST,
  TEMA1_FUNCTIONS,
  TEMA2_MODALIDADES,
  TEMA3_COMUNICACION,
  TEMA4_GRAMATICA,
  TEMA5_LENGUAJE_LITERARIO,
  TEMA6_PROSA_VERSO,
  TEMA7_LITERATURA_POPULAR,
  TEMA8_LITERATURA_CULTA,
  TEMA9_ROMANCE_LEYENDA,
  TEMA10_GENEROS,
  TEMA11_ALL_18_FIGURES,
  TEMA12_COMMANDS,
  TEMA12_EXPRESSIONS,
  TEMA13_ORIGINAL_EXAM_QA,
  TEMA14_SIMULACRO_TEXT,
  TEMA14_EX2_18_FIGURES,
} from '../data/course2Data';
import {
  ClickTranslate,
  AnswerReveal,
  BilingualTable,
  SectionHeading,
} from './StudyPrimitives';

const COURSE2_TOC = [
  { id: 'c2-temario', label: 'Temario del examen' },
  { id: 'c2-t1', label: 'Tema 1. Funciones del lenguaje' },
  { id: 'c2-t2', label: 'Tema 2. Modalidades oracionales' },
  { id: 'c2-t3', label: 'Tema 3. La comunicación' },
  { id: 'c2-t4', label: 'Tema 4. Categorías gramaticales' },
  { id: 'c2-t5', label: 'Tema 5. El lenguaje literario' },
  { id: 'c2-t6', label: 'Tema 6. La prosa y el verso' },
  { id: 'c2-t7', label: 'Tema 7. Literatura popular' },
  { id: 'c2-t8', label: 'Tema 8. Literatura culta' },
  { id: 'c2-t9', label: 'Tema 9. Romance, mito, leyenda' },
  { id: 'c2-t10', label: 'Tema 10. Géneros literarios' },
  { id: 'c2-t11', label: 'Tema 11. 18 figuras literarias' },
  { id: 'c2-t12', label: 'Tema 12. Analizar un texto' },
  { id: 'c2-t13', label: 'Tema 13. Examen original' },
  { id: 'c2-t14', label: 'Tema 14. Simulacro de examen' },
];

const ALL_FIGURE_NAMES = TEMA11_ALL_18_FIGURES.map((f) => f.fig);

export function Course2View() {
  const [selectedWordIdx, setSelectedWordIdx] = useState<number>(0);
  const [wordTags, setWordTags] = useState<Record<number, string>>({});
  const [showT4Table, setShowT4Table] = useState(false);

  const [showFullSimTranslation, setShowFullSimTranslation] = useState(false);

  const [simFigs, setSimFigs] = useState<Record<number, string>>({});
  const [simShowAnswers, setSimShowAnswers] = useState(false);

  const simCorrectCount = TEMA14_EX2_18_FIGURES.filter((item) => simFigs[item.num] === item.answer).length;
  const simPoints = (simCorrectCount / 18) * 3;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 items-start">
      {/* Left Sticky TOC */}
      <aside className="hidden lg:block sticky top-24 bg-white border border-orange-200/80 rounded-xl p-4 shadow-xs">
        <div className="text-xs font-bold text-[#C2410C] mb-3 px-2">
          Temario · Temas 1–14
        </div>
        <nav className="space-y-0.5">
          {COURSE2_TOC.map((item) => (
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
        {/* Mobile TOC */}
        <div className="lg:hidden overflow-x-auto pb-2 -mx-1 px-1 flex gap-2">
          {COURSE2_TOC.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 hover:border-orange-400 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Intro */}
        <header className="bg-white border border-orange-200/90 border-t-4 border-t-[#EA580C] rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="text-xs font-bold tracking-wide text-[#C2410C]">
            Lengua Castellana — 1.º ESO · Temas 1–14
          </div>
          <ClickTranslate
            es={COURSE2_INTRO.titleEs}
            hy={COURSE2_INTRO.titleHy}
            variant="heading"
            esClassName="font-display text-2xl sm:text-3xl font-bold leading-snug"
          />
          <ClickTranslate es={COURSE2_INTRO.descEs} hy={COURSE2_INTRO.descHy} />
          <div className="pt-2 border-t border-orange-100">
            <ClickTranslate es={COURSE2_INTRO.noteEs} hy={COURSE2_INTRO.noteHy} />
          </div>
        </header>

        {/* Temario */}
        <section id="c2-temario" className="scroll-mt-24 space-y-4">
          <SectionHeading
            kicker="Temario · Թեմաներ"
            es="Temario del examen"
            hy="Քննության թեմաները"
          />
          <BilingualTable headers={['Español', 'Հայերեն']} rows={TEMARIO_LIST} />
        </section>

        {/* TEMA 1 */}
        <section id="c2-t1" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="TEMA 1 · ԹԵՄԱ 1"
            es="TEMA 1. Las funciones del lenguaje"
            hy="ԹԵՄԱ 1. Լեզվի գործառույթները"
          />
          <div className="space-y-3">
            <ClickTranslate es={TEMA1_FUNCTIONS.defEs} hy={TEMA1_FUNCTIONS.defHy} />
            <ClickTranslate es={TEMA1_FUNCTIONS.subEs} hy={TEMA1_FUNCTIONS.subHy} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TEMA1_FUNCTIONS.list.map((fn) => (
              <div key={fn.num} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <ClickTranslate
                  es={`${fn.num}. ${fn.nameEs}`}
                  hy={fn.nameHy}
                  esClassName="font-display text-xl font-bold"
                  showActions={false}
                />
                <ClickTranslate es={fn.defEs} hy={fn.defHy} showActions={false} />
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="text-xs font-semibold text-slate-600">Ejemplos · Օրինակներ</div>
                  {fn.examples.map((ex, i) => (
                    <ClickTranslate key={i} es={ex.es} hy={ex.hy} showActions={false} />
                  ))}
                </div>
                <div className="space-y-2 pt-1">
                  <div className="text-xs font-semibold text-orange-700">¿Cómo reconocerla? · Ինչպե՞ս ճանաչել</div>
                  <ClickTranslate es={fn.howEs} hy={fn.howHy} showActions={false} />
                </div>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                  <th className="py-3 px-4">Función</th>
                  <th className="py-3 px-4">Intención — Նպատակ</th>
                  <th className="py-3 px-4">Elemento destacado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {TEMA1_FUNCTIONS.list.map((fn) => (
                  <tr key={fn.num}>
                    <td className="py-3 px-4 font-bold text-lg text-slate-900">{fn.nameEs.split(' ')[1]}</td>
                    <td className="py-3 px-4">
                      <ClickTranslate es={fn.intentEs} hy={fn.intentHy} showActions={false} />
                    </td>
                    <td className="py-3 px-4 text-orange-800 font-semibold text-base">{fn.element}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3">
            <ClickTranslate es="1.4. Preguntas típicas del examen" hy="1.4. Քննության տիպական հարցեր" esClassName="font-display text-2xl font-bold" showActions={false} />
            {TEMA1_FUNCTIONS.qa.map((q) => (
              <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5">
                <ClickTranslate es={q.qEs} hy={q.qHy} />
                <AnswerReveal aEs={q.aEs} aHy={q.aHy} />
              </div>
            ))}
          </div>
        </section>

        {/* TEMA 2 */}
        <section id="c2-t2" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="TEMA 2 · ԹԵՄԱ 2"
            es="TEMA 2. Las modalidades oracionales"
            hy="ԹԵՄԱ 2. Նախադասությունների տեսակներն ըստ խոսողի նպատակի"
          />
          <div className="space-y-3">
            <ClickTranslate es={TEMA2_MODALIDADES.defEs} hy={TEMA2_MODALIDADES.defHy} />
            <ClickTranslate es={TEMA2_MODALIDADES.subEs} hy={TEMA2_MODALIDADES.subHy} />
          </div>

          <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                  <th className="py-3 px-4">Modalidad</th>
                  <th className="py-3 px-4">Explicación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {TEMA2_MODALIDADES.types.map((t, i) => (
                  <tr key={i}>
                    <td className="py-3 px-4 font-bold text-lg text-slate-900 align-top">{t.name}</td>
                    <td className="py-3 px-4 align-top">
                      <ClickTranslate es={t.es} hy={t.hy} showActions={false} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TEMA2_MODALIDADES.detailedExamples.map((grp, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <ClickTranslate es={grp.titleEs} hy={grp.titleHy} showActions={false} />
                <div className="space-y-2">
                  {grp.items.map((it, j) => (
                    <ClickTranslate key={j} es={it.es} hy={it.hy} showActions={false} />
                  ))}
                </div>
                {grp.noteEs && grp.noteHy && (
                  <div className="pt-2 border-t border-slate-100">
                    <ClickTranslate es={grp.noteEs} hy={grp.noteHy} showActions={false} />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <ClickTranslate
              es="2.3. Diferencia entre función del lenguaje y modalidad oracional"
              hy="2.3. Լեզվի գործառույթի և նախադասության տեսակի տարբերությունը"
              esClassName="font-display text-2xl font-bold"
              showActions={false}
            />
            <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                    <th className="py-3 px-4">Oración</th>
                    <th className="py-3 px-4">Función</th>
                    <th className="py-3 px-4">Modalidad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {TEMA2_MODALIDADES.funcVsMod.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-3 px-4">
                        <ClickTranslate es={row.oracionEs} hy={row.oracionHy} showActions={false} />
                      </td>
                      <td className="py-3 px-4 font-semibold text-orange-800 text-base">{row.func}</td>
                      <td className="py-3 px-4 text-slate-800 text-base">{row.mod}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ClickTranslate
              es="Importante: Una oración puede tener una función expresiva sin ser exclamativa. No debemos confundir estos dos conceptos."
              hy="Կարևոր է․ Նախադասությունը կարող է ունենալ զգացմունքային գործառույթ՝ առանց բացականչական լինելու։ Չպետք է շփոթել այս երկու հասկացությունները։"
            />
          </div>

          <div className="space-y-3">
            <ClickTranslate es="2.4. Preguntas del examen con respuestas" hy="2.4. Քննության հարցեր պատասխաններով" esClassName="font-display text-2xl font-bold" showActions={false} />
            {TEMA2_MODALIDADES.qa.map((q) => (
              <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5">
                <ClickTranslate es={q.qEs} hy={q.qHy} />
                <AnswerReveal aEs={q.aEs} aHy={q.aHy} />
              </div>
            ))}
          </div>
        </section>

        {/* TEMA 3 */}
        <section id="c2-t3" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="TEMA 3 · ԹԵՄԱ 3"
            es="TEMA 3. La comunicación"
            hy="ԹԵՄԱ 3. Հաղորդակցություն"
          />
          <ClickTranslate es={TEMA3_COMUNICACION.defEs} hy={TEMA3_COMUNICACION.defHy} />

          {/* Clean Custom SVG Diagram in Spanish & Armenian */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="text-xs font-semibold text-slate-600 mb-3">
              Los elementos de la comunicación · Հաղորդակցության տարրերը
            </div>
            <svg viewBox="0 0 760 220" className="w-full h-auto" role="img" aria-label="Esquema de la comunicación">
              <rect x="10" y="10" width="740" height="200" rx="14" fill="#FFF7ED" stroke="#FDBA74" strokeDasharray="6 4" />
              <text x="380" y="34" textAnchor="middle" fill="#9A3412" fontSize="13" fontWeight="700">
                CONTEXTO · Համատեքստ
              </text>

              <rect x="35" y="75" width="145" height="72" rx="10" fill="#EA580C" />
              <text x="107" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700">Emisor</text>
              <text x="107" y="126" textAnchor="middle" fill="#FFEDD5" fontSize="12">Ուղարկող</text>

              <rect x="275" y="55" width="210" height="44" rx="8" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.5" />
              <text x="380" y="81" textAnchor="middle" fill="#9A3412" fontSize="13" fontWeight="700">Mensaje · Հաղորդագրություն</text>

              <rect x="275" y="110" width="210" height="36" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
              <text x="380" y="132" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="600">Canal · Հաղորդակցման ուղի</text>

              <rect x="275" y="156" width="210" height="36" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
              <text x="380" y="178" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="600">Código · Կոդ</text>

              <rect x="580" y="75" width="145" height="72" rx="10" fill="#EA580C" />
              <text x="652" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700">Receptor</text>
              <text x="652" y="126" textAnchor="middle" fill="#FFEDD5" fontSize="12">Ստացող</text>

              <line x1="180" y1="111" x2="268" y2="78" stroke="#EA580C" strokeWidth="2.5" />
              <polygon points="273,76 263,75 266,83" fill="#EA580C" />
              <line x1="485" y1="78" x2="573" y2="111" stroke="#EA580C" strokeWidth="2.5" />
              <polygon points="578,113 569,105 566,113" fill="#EA580C" />
            </svg>
          </div>

          <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                  <th className="py-3 px-4">Elemento</th>
                  <th className="py-3 px-4">Definición</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {TEMA3_COMUNICACION.elements.map((e, i) => (
                  <tr key={i}>
                    <td className="py-3 px-4 font-bold text-lg text-slate-900 align-top">{e.name}</td>
                    <td className="py-3 px-4 align-top">
                      <ClickTranslate es={e.es} hy={e.hy} showActions={false} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="text-xs font-semibold text-orange-700">3.3. Ejemplo práctico · Գործնական օրինակ</div>
            <ClickTranslate es={TEMA3_COMUNICACION.situationEs} hy={TEMA3_COMUNICACION.situationHy} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {TEMA3_COMUNICACION.practicalQA.map((q) => (
                <div key={q.id} className="p-4 border border-slate-200 rounded-xl">
                  <ClickTranslate es={q.qEs} hy={q.qHy} showActions={false} />
                  <AnswerReveal aEs={q.aEs} aHy={q.aHy} />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="text-xs font-semibold text-orange-700">Comunicación verbal · Բառային հաղորդակցություն</div>
              <ClickTranslate es={TEMA3_COMUNICACION.verbal.defEs} hy={TEMA3_COMUNICACION.verbal.defHy} showActions={false} />
              <ClickTranslate es={TEMA3_COMUNICACION.verbal.exEs} hy={TEMA3_COMUNICACION.verbal.exHy} showActions={false} />
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="text-xs font-semibold text-orange-700">Comunicación no verbal · Ոչ բառային հաղորդակցություն</div>
              <ClickTranslate es={TEMA3_COMUNICACION.noVerbal.defEs} hy={TEMA3_COMUNICACION.noVerbal.defHy} showActions={false} />
              <ClickTranslate es={TEMA3_COMUNICACION.noVerbal.exEs} hy={TEMA3_COMUNICACION.noVerbal.exHy} showActions={false} />
            </div>
          </div>
        </section>

        {/* TEMA 4 */}
        <section id="c2-t4" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="TEMA 4 · ԹԵՄԱ 4"
            es="TEMA 4. Las categorías gramaticales"
            hy="ԹԵՄԱ 4. Խոսքի մասերը"
          />
          <ClickTranslate es={TEMA4_GRAMATICA.defEs} hy={TEMA4_GRAMATICA.defHy} />

          {/* 1. Sustantivo */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <ClickTranslate
              es="1. Sustantivo: Sirve para nombrar personas, animales, lugares, objetos, sentimientos o ideas."
              hy="1. Գոյական․ Անվանում է մարդկանց, կենդանիներ, վայրեր, առարկաներ, զգացմունքներ կամ գաղափարներ։"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <BilingualTable headers={['Sustantivo', 'Հայերեն']} rows={TEMA4_GRAMATICA.sustantivoExamples} />
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-2.5 px-3">Tipo</th>
                      <th className="py-2.5 px-3">Ejemplo</th>
                      <th className="py-2.5 px-3">Հայերեն</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {TEMA4_GRAMATICA.sustantivoTypes.map((r, i) => (
                      <tr key={i}>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">{r.tipo}</td>
                        <td className="py-2.5 px-3">
                          <ClickTranslate es={r.ex} hy={r.hy} showActions={false} />
                        </td>
                        <td className="py-2.5 px-3 text-slate-700 text-sm">{r.hy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <ClickTranslate es="Ejemplo de examen: Clasifica el sustantivo «amistad»." hy="Դասակարգի՛ր «amistad» գոյականը։" showActions={false} />
              <AnswerReveal
                aEs="Es un sustantivo común, abstracto y femenino."
                aHy="Հասարակ, վերացական, իգական սեռի գոյական է։"
              />
            </div>
          </div>

          {/* 2. Adjetivo & 3. Determinante */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <ClickTranslate
                es="2. Adjetivo: Expresa cualidades, características o propiedades del sustantivo."
                hy="2. Ածական․ Արտահայտում է գոյականի հատկանիշները կամ հատկությունները։"
              />
              {TEMA4_GRAMATICA.adjetivoExamples.map((ex, i) => (
                <ClickTranslate key={i} es={ex.es} hy={ex.hy} showActions={false} />
              ))}
              <div className="pt-2 border-t border-slate-100">
                <ClickTranslate es="Pregunta: ¿Qué categoría gramatical es «bonitas»?" hy="Ի՞նչ խոսքի մաս է «bonitas» բառը։" showActions={false} />
                <AnswerReveal
                  aEs="Es un adjetivo porque expresa una cualidad del sustantivo «flores»."
                  aHy="Ածական է, քանի որ արտահայտում է «flores» գոյականի հատկանիշը։"
                />
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <ClickTranslate
                es="3. Determinante: Acompaña al sustantivo y aporta información sobre él, como posesión, cantidad, identificación o distancia."
                hy="3. Գոյականին ուղեկցող որոշիչ բառ․ Ուղեկցում է գոյականին և լրացուցիչ տեղեկություն հաղորդում դրա պատկանելության, քանակի, որոշակիության կամ հեռավորության մասին։"
              />
              <div className="divide-y divide-slate-100 text-sm">
                {TEMA4_GRAMATICA.determinanteTypes.map((d, i) => (
                  <div key={i} className="py-2 flex flex-wrap justify-between gap-2">
                    <span className="font-semibold text-slate-900">{d.tipo}:</span>
                    <span className="text-slate-700">{d.ex}</span>
                    <span className="text-orange-800 font-medium">{d.hy}</span>
                  </div>
                ))}
              </div>
              <ClickTranslate
                es="El artículo pertenece al grupo de los determinantes, aunque en algunos ejercicios escolares se estudia por separado."
                hy="Հոդը պատկանում է determinantes խմբին, թեև դպրոցական որոշ վարժություններում այն ուսումնասիրվում է առանձին։"
                showActions={false}
              />
            </div>
          </div>

          {/* 4. Pronombre */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <ClickTranslate
              es="4. Pronombre: Es una palabra que puede ocupar el lugar de un sustantivo o grupo nominal. Ejemplos: yo, tú, él, ella, nosotros, alguien, nadie, esto, aquello."
              hy="4. Դերանուն․ Բառ է, որը կարող է փոխարինել գոյականին կամ գոյականական բառակապակցությանը։ Օրինակներ՝ ես, դու, նա, մենք, ինչ-որ մեկը, ոչ ոք, սա, այն։"
            />
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                    <th className="py-2.5 px-4">Determinante</th>
                    <th className="py-2.5 px-4">Pronombre</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {TEMA4_GRAMATICA.detVsPron.map((r, i) => (
                    <tr key={i}>
                      <td className="py-3 px-4"><ClickTranslate es={r.detEs} hy={r.detHy} showActions={false} /></td>
                      <td className="py-3 px-4"><ClickTranslate es={r.pronEs} hy={r.pronHy} showActions={false} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 5 Verbo, 6 Adverbio, 7 Preposición, 8 Conjunción, 9 Interjección */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <ClickTranslate
                es="5. Verbo: Expresa una acción, un estado o un proceso."
                hy="5. Բայ․ Արտահայտում է գործողություն, վիճակ կամ գործընթաց։"
              />
              <div className="grid grid-cols-2 gap-2 text-sm">
                {TEMA4_GRAMATICA.verboTypes.map((v, i) => (
                  <div key={i} className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                    <span className="font-semibold text-slate-900">{v.ex}</span> ({v.tipo}) · <span className="text-orange-800">{v.hy}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-slate-100">
                <ClickTranslate es="Ejemplo de examen: Analiza el verbo «estudiábamos»." hy="Վերլուծի՛ր «estudiábamos» բայը։" showActions={false} />
                <AnswerReveal
                  aEs="Verbo estudiar, primera persona del plural, pretérito imperfecto de indicativo."
                  aHy="Estudiar բայ, առաջին դեմք, հոգնակի թիվ, սահմանական եղանակի անցյալ անկատար ժամանակաձև։"
                />
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <ClickTranslate
                es="6. Adverbio: Es una palabra generalmente invariable que modifica a un verbo, un adjetivo, otro adverbio o toda una oración."
                hy="6. Մակբայ․ Հիմնականում անփոփոխ բառ է, որը լրացնում է բային, ածականին, մեկ այլ մակբայի կամ ամբողջ նախադասությանը։"
              />
              <div className="divide-y divide-slate-100 text-sm">
                {TEMA4_GRAMATICA.adverbioTypes.map((a, i) => (
                  <div key={i} className="py-2 flex flex-wrap justify-between gap-2">
                    <span className="font-semibold text-slate-900">{a.tipo}: {a.ex}</span>
                    <span className="text-orange-800">{a.hy}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <ClickTranslate
                es="7. Preposición: Es una palabra invariable que relaciona diferentes elementos de la oración. Ejemplos: a, ante, bajo, con, contra, de, desde, durante, en, entre, hacia, hasta, para, por, sin, sobre, tras."
                hy="7. Նախդիր․ Անփոփոխ բառ է, որը կապում է նախադասության տարբեր անդամները։ Օրինակներ՝ դեպի, հետ, առանց, համար, վրա, տակ, միջև և այլն։"
              />
              <ClickTranslate
                es="9. Interjección: Expresa emociones, reacciones, saludos o llamadas de atención. Ejemplos: ¡Ay!, ¡Uf!, ¡Eh!, ¡Hola!"
                hy="9. Ձայնարկություն․ Արտահայտում է զգացմունքներ, արձագանքներ, ողջույն։ Վա՜յ, Ու՜ֆ, Հե՜յ, Բարև։"
              />
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <ClickTranslate
                es="8. Conjunción: Une palabras, grupos de palabras u oraciones."
                hy="8. Շաղկապ․ Կապում է բառեր, բառակապակցություններ կամ նախադասություններ։"
              />
              <div className="grid grid-cols-2 gap-2 text-sm">
                {TEMA4_GRAMATICA.conjunciones.map((c, i) => (
                  <div key={i} className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg flex justify-between">
                    <span className="font-semibold">{c.es}</span>
                    <span className="text-orange-800">{c.hy}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4.3 Variables vs Invariables */}
          <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                  <th className="py-3 px-4">4.3. Palabras variables — Փոփոխվող</th>
                  <th className="py-3 px-4">Palabras invariables — Անփոփոխ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {TEMA4_GRAMATICA.variablesInvariables.map((r, i) => (
                  <tr key={i}>
                    <td className="py-3 px-4"><ClickTranslate es={r.varEs} hy={r.varHy} showActions={false} /></td>
                    <td className="py-3 px-4">{r.invEs ? <ClickTranslate es={r.invEs} hy={r.invHy} showActions={false} /> : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 4.4 Interactive Sentence Tagger */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="text-xs font-semibold text-orange-700">4.4. Ejercicio típico del examen · Քննության տիպական առաջադրանք</div>
                <ClickTranslate
                  es="Identifica la categoría gramatical de cada palabra."
                  hy="Որոշի՛ր յուրաքանչյուր բառի խոսքի մասը։"
                  esClassName="font-display text-2xl font-bold"
                  showActions={false}
                />
              </div>
              <button
                type="button"
                onClick={() => setShowT4Table((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                {showT4Table ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>
                  {showT4Table
                    ? 'Ocultar respuestas — Թաքցնել պատասխանները'
                    : 'Ver respuestas — Տեսնել պատասխանները'}
                </span>
              </button>
            </div>

            <ClickTranslate
              es={TEMA4_GRAMATICA.sentenceExercise.sentenceEs}
              hy={TEMA4_GRAMATICA.sentenceExercise.sentenceHy}
            />

            <div className="flex flex-wrap gap-2">
              {TEMA4_GRAMATICA.sentenceExercise.words.map((w, idx) => {
                const chosen = wordTags[idx];
                const isRight = chosen === w.cat;
                const isSelected = selectedWordIdx === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedWordIdx(idx)}
                    className={`px-4 py-2.5 rounded-lg border text-base font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-orange-600 bg-orange-600 text-white ring-2 ring-orange-200'
                        : chosen
                        ? isRight
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                          : 'border-rose-400 bg-rose-50 text-rose-950'
                        : 'border-slate-300 bg-white text-slate-900 hover:border-orange-400'
                    }`}
                  >
                    <div>{w.word}</div>
                    {chosen && (
                      <div className="text-xs mt-0.5 font-semibold">
                        {isRight ? '✓ ' : '✗ '}
                        {chosen}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
              <div className="text-sm font-semibold text-slate-700">
                Selecciona la categoría de «{TEMA4_GRAMATICA.sentenceExercise.words[selectedWordIdx].word}»:
              </div>
              <div className="flex flex-wrap gap-2">
                {TEMA4_GRAMATICA.sentenceExercise.categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setWordTags((prev) => ({ ...prev, [selectedWordIdx]: cat.id }));
                      if (selectedWordIdx < TEMA4_GRAMATICA.sentenceExercise.words.length - 1) {
                        setSelectedWordIdx(selectedWordIdx + 1);
                      }
                    }}
                    className="px-3.5 py-2 text-sm font-medium bg-white border border-slate-300 rounded-lg hover:border-orange-500 hover:text-orange-900 cursor-pointer"
                  >
                    {cat.es} — {cat.hy}
                  </button>
                ))}
              </div>
            </div>

            {showT4Table && (
              <div className="overflow-x-auto border border-slate-200 rounded-xl animate-reveal">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-2.5 px-4">Palabra</th>
                      <th className="py-2.5 px-4">Categoría gramatical</th>
                      <th className="py-2.5 px-4">Հայերեն</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {TEMA4_GRAMATICA.sentenceExercise.words.map((w, i) => (
                      <tr key={i}>
                        <td className="py-2.5 px-4 font-bold text-base text-slate-900">{w.word}</td>
                        <td className="py-2.5 px-4 text-slate-800 text-base">{w.fullEs}</td>
                        <td className="py-2.5 px-4 text-orange-900 text-base">{w.fullHy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* TEMA 5 */}
        <section id="c2-t5" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="TEMA 5 · ԹԵՄԱ 5"
            es="TEMA 5. El lenguaje literario"
            hy="ԹԵՄԱ 5. Գեղարվեստական լեզուն"
          />
          <div className="space-y-3">
            <ClickTranslate es={TEMA5_LENGUAJE_LITERARIO.defEs} hy={TEMA5_LENGUAJE_LITERARIO.defHy} />
            <ClickTranslate es={TEMA5_LENGUAJE_LITERARIO.subEs} hy={TEMA5_LENGUAJE_LITERARIO.subHy} />
          </div>
          <BilingualTable headers={['5.2. Características (Español)', 'Հայերեն']} rows={TEMA5_LENGUAJE_LITERARIO.features} />
          <div className="space-y-3">
            <ClickTranslate es="5.4. Preguntas del examen" hy="5.4. Քննության հարցեր" esClassName="font-display text-2xl font-bold" showActions={false} />
            {TEMA5_LENGUAJE_LITERARIO.qa.map((q) => (
              <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5">
                <ClickTranslate es={q.qEs} hy={q.qHy} />
                <AnswerReveal aEs={q.aEs} aHy={q.aHy} />
              </div>
            ))}
          </div>
        </section>

        {/* TEMA 6 */}
        <section id="c2-t6" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="TEMA 6 · ԹԵՄԱ 6"
            es="TEMA 6. La prosa y el verso"
            hy="ԹԵՄԱ 6. Արձակը և չափածոն"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="text-xs font-semibold text-orange-700">PROSA · ԱՐՁԱԿ</div>
              <ClickTranslate es={TEMA6_PROSA_VERSO.prosaExampleEs} hy={TEMA6_PROSA_VERSO.prosaExampleHy} />
              <div className="pt-2 border-t border-slate-100">
                <ClickTranslate es={TEMA6_PROSA_VERSO.prosaDefEs} hy={TEMA6_PROSA_VERSO.prosaDefHy} showActions={false} />
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="text-xs font-semibold text-orange-700">VERSO · ՉԱՓԱԾՈ</div>
              <ClickTranslate es={TEMA6_PROSA_VERSO.versoExampleEs} hy={TEMA6_PROSA_VERSO.versoExampleHy} />
              <div className="pt-2 border-t border-slate-100">
                <ClickTranslate es={TEMA6_PROSA_VERSO.versoDefEs} hy={TEMA6_PROSA_VERSO.versoDefHy} showActions={false} />
              </div>
            </div>
          </div>
          <BilingualTable headers={['6.3. Vocabulario de la poesía', 'Հայերեն']} rows={TEMA6_PROSA_VERSO.vocabulario} />
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <ClickTranslate es={TEMA6_PROSA_VERSO.qa.qEs} hy={TEMA6_PROSA_VERSO.qa.qHy} />
            <AnswerReveal aEs={TEMA6_PROSA_VERSO.qa.aEs} aHy={TEMA6_PROSA_VERSO.qa.aHy} />
          </div>
        </section>

        {/* TEMA 7 */}
        <section id="c2-t7" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="TEMA 7 · ԹԵՄԱ 7"
            es="TEMA 7. La literatura popular"
            hy="ԹԵՄԱ 7. Ժողովրդական գրականություն"
          />
          <ClickTranslate es={TEMA7_LITERATURA_POPULAR.defEs} hy={TEMA7_LITERATURA_POPULAR.defHy} />
          <BilingualTable headers={['7.2. Características (Español)', 'Հայերեն']} rows={TEMA7_LITERATURA_POPULAR.features} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TEMA7_LITERATURA_POPULAR.rasgos.map((r, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
                <ClickTranslate es={r.titleEs} hy={r.titleHy} showActions={false} />
                <ClickTranslate es={r.descEs} hy={r.descHy} showActions={false} />
              </div>
            ))}
          </div>
          <BilingualTable headers={['7.4. Ejemplos de literatura popular', 'Հայերեն']} rows={TEMA7_LITERATURA_POPULAR.examples} />
          <div className="space-y-3">
            <ClickTranslate es="7.5. Preguntas del examen con respuestas" hy="7.5. Քննության հարցեր պատասխաններով" esClassName="font-display text-2xl font-bold" showActions={false} />
            {TEMA7_LITERATURA_POPULAR.qa.map((q) => (
              <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5">
                <ClickTranslate es={q.qEs} hy={q.qHy} />
                <AnswerReveal aEs={q.aEs} aHy={q.aHy} />
              </div>
            ))}
          </div>
        </section>

        {/* TEMA 8 */}
        <section id="c2-t8" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="TEMA 8 · ԹԵՄԱ 8"
            es="TEMA 8. La literatura culta"
            hy="ԹԵՄԱ 8. Հեղինակային գրականություն"
          />
          <div className="space-y-3">
            <ClickTranslate es={TEMA8_LITERATURA_CULTA.defEs} hy={TEMA8_LITERATURA_CULTA.defHy} />
            <ClickTranslate es={TEMA8_LITERATURA_CULTA.obsEs} hy={TEMA8_LITERATURA_CULTA.obsHy} />
          </div>
          <BilingualTable headers={['8.2. Características (Español)', 'Հայերեն']} rows={TEMA8_LITERATURA_CULTA.features} />
          <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                  <th className="py-3 px-4">Característica</th>
                  <th className="py-3 px-4">Culta</th>
                  <th className="py-3 px-4">Popular</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {TEMA8_LITERATURA_CULTA.comparison.map((c, i) => (
                  <tr key={i}>
                    <td className="py-3 px-4 font-bold text-base align-top">{c.featEs} · <span className="text-xs font-normal text-slate-500">{c.featHy}</span></td>
                    <td className="py-3 px-4 align-top"><ClickTranslate es={c.cultaEs} hy={c.cultaHy} showActions={false} /></td>
                    <td className="py-3 px-4 align-top"><ClickTranslate es={c.popEs} hy={c.popHy} showActions={false} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
              <div className="text-xs font-semibold text-orange-700">8.4. Si es literatura culta</div>
              <ClickTranslate
                es="Este texto pertenece a la literatura culta porque tiene un autor conocido, se transmite por escrito y utiliza un lenguaje elaborado con recursos literarios."
                hy="Այս տեքստը պատկանում է հեղինակային գրականությանը, քանի որ ունի հայտնի հեղինակ, փոխանցվում է գրավոր ձևով և օգտագործում է մշակված լեզու ու գեղարվեստական միջոցներ։"
              />
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
              <div className="text-xs font-semibold text-orange-700">Si es literatura popular</div>
              <ClickTranslate
                es="Este texto pertenece a la literatura popular porque forma parte de la tradición oral, se transmite de generación en generación y su autor es desconocido."
                hy="Այս տեքստը պատկանում է ժողովրդական գրականությանը, քանի որ բանավոր ավանդույթի մաս է կազմում, փոխանցվում է սերնդից սերունդ, և հեղինակը հայտնի չէ։"
              />
            </div>
          </div>
        </section>

        {/* TEMA 9 */}
        <section id="c2-t9" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="TEMA 9 · ԹԵՄԱ 9"
            es="TEMA 9. El romance, la leyenda, el cuento y el mito"
            hy="ԹԵՄԱ 9. Ռոմանսը, լեգենդը, հեքիաթը և առասպելը"
          />

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <ClickTranslate es={TEMA9_ROMANCE_LEYENDA.romanceDefEs} hy={TEMA9_ROMANCE_LEYENDA.romanceDefHy} />
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
              <div className="text-xs font-semibold text-orange-700">Ejemplo de romance · Ռոմանսի օրինակ (8– / 8a)</div>
              {TEMA9_ROMANCE_LEYENDA.romanceLines.map((line) => (
                <div key={line.num} className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-2.5 flex-1">
                    <span className="font-mono-num text-sm font-bold text-slate-400 pt-3">{line.num}.</span>
                    <div className="flex-1">
                      <ClickTranslate es={line.textEs} hy={line.textHy} showActions={false} />
                    </div>
                  </div>
                  <span className="font-mono-num text-sm font-bold text-orange-700 whitespace-nowrap pt-3">{line.metric}</span>
                </div>
              ))}
              <div className="text-sm text-slate-700 pt-2">
                Rima asonante: <strong>temprana / cansada → a-a</strong> (Ձայնավորային հանգ՝ a-a) · <strong>8a</strong> (8 sílabas con rima) · <strong>8–</strong> (8 sílabas sin rima)
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100">
              <ClickTranslate
                es="9.3. ¿Cómo contar las sílabas de un verso? — La sinalefa"
                hy="Ինչպե՞ս հաշվել բանաստեղծական տողի վանկերը։ Ձայնավորների միաձուլում (Sinalefa)"
                showActions={false}
              />
              <div className="p-4 bg-orange-50/50 border border-orange-200 rounded-xl space-y-3">
                <div className="text-lg font-bold text-slate-900">«La luna ilumina el mar.»</div>
                <div className="flex flex-wrap gap-2">
                  {TEMA9_ROMANCE_LEYENDA.sinalefaSyllables.map((s) => (
                    <div
                      key={s.num}
                      className={`px-3.5 py-2 rounded-lg border text-center min-w-[58px] ${
                        s.sinalefa ? 'bg-orange-600 text-white border-orange-600' : 'bg-white text-slate-900 border-slate-300'
                      }`}
                    >
                      <div className="text-base font-bold">{s.syl}</div>
                      <div className={`font-mono-num text-xs ${s.sinalefa ? 'text-orange-100' : 'text-slate-500'}`}>{s.num}</div>
                    </div>
                  ))}
                  <div className="px-4 py-2 rounded-lg border border-emerald-400 bg-emerald-50 text-emerald-950 text-center">
                    <div className="font-mono-num text-base font-bold">7 + 1 = 8</div>
                    <div className="text-xs">Aguda («mar»)</div>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {TEMA9_ROMANCE_LEYENDA.ultimaPalabra.map((u, i) => (
                    <div key={i} className="p-3 bg-white border border-slate-200 rounded-xl space-y-2">
                      <div className="font-bold text-sm text-slate-900">{u.tipo}</div>
                      <ClickTranslate es={u.reglaEs} hy={u.reglaHy} showActions={false} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <ClickTranslate es="9.4. La leyenda" hy="Լեգենդ, ավանդազրույց" esClassName="font-display text-xl font-bold" showActions={false} />
              <ClickTranslate
                es="Es un relato tradicional que suele relacionarse con un lugar, personaje o acontecimiento histórico, pero incorpora elementos fantásticos."
                hy="Ավանդական պատմություն է, որը սովորաբար կապված է որևէ վայրի, պատմական անձի կամ իրադարձության հետ, սակայն ներառում է երևակայական տարրեր։"
                showActions={false}
              />
              <AnswerReveal
                aEs="Porque relaciona un lugar concreto, el puente, con un acontecimiento fantástico."
                aHy="Քանի որ կոնկրետ վայրն՝ կամուրջը, կապվում է երևակայական իրադարձության հետ։"
                label="¿Por qué es una leyenda? — Տեսնել պատասխանը"
              />
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <ClickTranslate es="9.5. El cuento" hy="Հեքիաթ, պատմվածք" esClassName="font-display text-xl font-bold" showActions={false} />
              <ClickTranslate
                es="Es una narración breve, generalmente ficticia, escrita en prosa, con un número reducido de personajes y un argumento sencillo."
                hy="Համառոտ, հիմնականում հորինված արձակ պատմություն է՝ սահմանափակ քանակով հերոսներով և պարզ սյուժեով։"
                showActions={false}
              />
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <ClickTranslate es="9.6. El mito" hy="Առասպել" esClassName="font-display text-xl font-bold" showActions={false} />
              <ClickTranslate
                es="Es una narración tradicional de carácter maravilloso, protagonizada frecuentemente por dioses o seres sobrenaturales, que intenta explicar el origen del mundo o de los fenómenos naturales."
                hy="Ավանդական հրաշապատում պատմություն է, որի հերոսները հաճախ աստվածներ կամ գերբնական էակներ են։ Այն փորձում է բացատրել աշխարհի կամ բնական երևույթների ծագումը։"
                showActions={false}
              />
              <AnswerReveal
                aEs="Porque intenta explicar un fenómeno natural (el trueno) mediante la intervención de un dios."
                aHy="Քանի որ փորձում է բացատրել բնական երևույթը աստծու միջամտության միջոցով։"
                label="¿Por qué es un mito? — Տեսնել պատասխանը"
              />
            </div>
          </div>

          <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                  <th className="py-3 px-4">9.7. Tipo</th>
                  <th className="py-3 px-4">Característica principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {TEMA9_ROMANCE_LEYENDA.summaryTable.map((r, i) => (
                  <tr key={i}>
                    <td className="py-3 px-4 font-bold text-lg text-slate-900 align-top">{r.tipo}</td>
                    <td className="py-3 px-4 align-top"><ClickTranslate es={r.es} hy={r.hy} showActions={false} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* TEMA 10 */}
        <section id="c2-t10" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="TEMA 10 · ԹԵՄԱ 10"
            es="TEMA 10. Los grandes géneros literarios"
            hy="ԹԵՄԱ 10. Հիմնական գրական ժանրերը"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <ClickTranslate es="10.1. La lírica" hy="Քնարական ժանր" esClassName="font-display text-xl font-bold" showActions={false} />
              <div className="space-y-2">
                {TEMA10_GENEROS.liricaFeatures.map((f, i) => (
                  <ClickTranslate key={i} es={f.es} hy={f.hy} showActions={false} />
                ))}
              </div>
              <ClickTranslate
                es={'Cuando recuerdo tu sonrisa,\nmi corazón vuelve a soñar.\nAunque la vida nos separe,\nnunca te voy a olvidar.'}
                hy={'Երբ հիշում եմ քո ժպիտը,\nԻմ սիրտը նորից երազում է։\nԹեև կյանքը մեզ բաժանի,\nԵս երբեք քեզ չեմ մոռանա։'}
                showActions={false}
              />
              <AnswerReveal
                aEs="Pertenece al género lírico porque expresa sentimientos personales, está escrito en verso y presenta un lenguaje poético."
                aHy="Պատկանում է քնարական ժանրին, քանի որ արտահայտում է անձնական զգացմունքներ, գրված է չափածոյով և օգտագործում է բանաստեղծական լեզու։"
              />
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <ClickTranslate es="10.2. La narrativa" hy="Պատմողական ժանր" esClassName="font-display text-xl font-bold" showActions={false} />
              <div className="space-y-2">
                {TEMA10_GENEROS.narrativaFeatures.map((f, i) => (
                  <ClickTranslate key={i} es={f.es} hy={f.hy} showActions={false} />
                ))}
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                <strong>Estructura:</strong> Planteamiento (Սկիզբ) → Nudo (Հանգույց) → Desenlace (Հանգուցալուծում)
              </div>
              <AnswerReveal
                aEs="Pertenece al género narrativo porque cuenta unos acontecimientos, presenta a un personaje llamado Daniel y tiene un narrador en tercera persona."
                aHy="Պատկանում է պատմողական ժանրին, քանի որ ներկայացնում է իրադարձություններ, ունի Դանիել անունով հերոս և երրորդ դեմքով պատմող։"
              />
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <ClickTranslate es="10.3. El teatro (género dramático)" hy="Թատերական ժանր" esClassName="font-display text-xl font-bold" showActions={false} />
              <div className="space-y-2">
                {TEMA10_GENEROS.teatroFeatures.map((f, i) => (
                  <ClickTranslate key={i} es={f.es} hy={f.hy} showActions={false} />
                ))}
              </div>
              <ClickTranslate
                es={'Clara: ¿Dónde has estado?\nDaniel: En el parque.\nClara: (Sonriendo) Me alegro de que hayas vuelto.'}
                hy={'Կլարա․ Որտե՞ղ էիր։\nԴանիել․ Այգում։\nԿլարա․ (Ժպտալով) Ուրախ եմ, որ վերադարձել ես։'}
                showActions={false}
              />
              <AnswerReveal
                aEs="Pertenece al género dramático porque la acción se desarrolla mediante el diálogo entre los personajes y aparece una acotación, «sonriendo»."
                aHy="Պատկանում է թատերական ժանրին, քանի որ գործողությունը զարգանում է հերոսների երկխոսության միջոցով, և առկա է «ժպտալով» բեմական ցուցումը։"
              />
            </div>
          </div>

          <BilingualTable headers={['Vocabulario teatral (Español)', 'Հայերեն']} rows={TEMA10_GENEROS.vocabularioTeatral} />

          <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-base">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                  <th className="py-3 px-4">10.4. Característica</th>
                  <th className="py-3 px-4">Lírica</th>
                  <th className="py-3 px-4">Narrativa</th>
                  <th className="py-3 px-4">Teatro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {TEMA10_GENEROS.comparison3.map((c, i) => (
                  <tr key={i}>
                    <td className="py-3 px-4 font-bold">{c.featEs} · <span className="text-xs font-normal text-slate-500">{c.featHy}</span></td>
                    <td className="py-3 px-4">{c.lirica}</td>
                    <td className="py-3 px-4">{c.narrativa}</td>
                    <td className="py-3 px-4">{c.teatro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* TEMA 11 */}
        <section id="c2-t11" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="TEMA 11 · ԹԵՄԱ 11"
            es="TEMA 11. Las figuras literarias (3 niveles · 18 figuras)"
            hy="ԹԵՄԱ 11. Գեղարվեստական արտահայտչամիջոցները (3 մակարդակ · 18 միջոց)"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1.5">
              <div className="text-sm font-bold text-orange-700">Nivel fónico · Հնչյունական</div>
              <p className="text-sm text-slate-700">Aliteración, onomatopeya, paronomasia, epanadiplosis.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1.5">
              <div className="text-sm font-bold text-orange-700">Nivel morfosintáctico · Ձևաբանական-շարահյուսական</div>
              <p className="text-sm text-slate-700">Hipérbaton, anáfora, asíndeton, polisíndeton, enumeración, pleonasmo.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1.5">
              <div className="text-sm font-bold text-orange-700">Nivel semántico · Իմաստային</div>
              <p className="text-sm text-slate-700">Metáfora, comparación, personificación, hipérbole, antítesis, paradoja, sinestesia, ironía.</p>
            </div>
          </div>

          <div className="bg-white border border-orange-200 rounded-2xl p-6 space-y-4">
            <ClickTranslate
              es="Las tres formas de la metáfora (A es B · B · B de A)"
              hy="Փոխաբերության երեք ձևերը"
              esClassName="font-display text-2xl font-bold"
              showActions={false}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
                <div className="font-mono-num text-sm font-bold text-orange-700">1. A es B</div>
                <ClickTranslate es="Tus ojos son dos estrellas." hy="Քո աչքերը երկու աստղեր են։" showActions={false} />
                <div className="text-xs text-slate-600">A (real): ojos · B (figurado): estrellas</div>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
                <div className="font-mono-num text-sm font-bold text-orange-700">2. Solo B</div>
                <ClickTranslate es="Dos estrellas iluminaban su rostro." hy="Երկու աստղեր լուսավորում էին նրա դեմքը։" showActions={false} />
                <div className="text-xs text-slate-600">A (implícito): ojos · B (figurado): estrellas</div>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
                <div className="font-mono-num text-sm font-bold text-orange-700">3. B de A</div>
                <ClickTranslate es="El fuego de una pasión." hy="Կրքի կրակը։" showActions={false} />
                <div className="text-xs text-slate-600">B (figurado): fuego · A (real): pasión</div>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                  <th className="py-3 px-4">Figura</th>
                  <th className="py-3 px-4">Nivel</th>
                  <th className="py-3 px-4">Clave</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {TEMA11_ALL_18_FIGURES.map((f, i) => (
                  <tr key={i}>
                    <td className="py-3 px-4 font-bold text-lg text-slate-900 align-top">{i + 1}. {f.fig}</td>
                    <td className="py-3 px-4 text-sm text-slate-600 align-top">{f.level}</td>
                    <td className="py-3 px-4 align-top">
                      <ClickTranslate es={f.keyEs} hy={f.keyHy} showActions={false} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* TEMA 12 */}
        <section id="c2-t12" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="TEMA 12 · ԹԵՄԱ 12"
            es="TEMA 12. Cómo analizar un texto en el examen"
            hy="ԹԵՄԱ 12. Ինչպե՞ս վերլուծել տեքստը քննության ժամանակ"
          />
          <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
                  <th className="py-3 px-4">Instrucción</th>
                  <th className="py-3 px-4">¿Qué debemos hacer?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {TEMA12_COMMANDS.map((c, i) => (
                  <tr key={i}>
                    <td className="py-3 px-4 align-top"><ClickTranslate es={c.cmdEs} hy={c.cmdHy} showActions={false} /></td>
                    <td className="py-3 px-4 align-top"><ClickTranslate es={c.doEs} hy={c.doHy} showActions={false} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ClickTranslate
            es="12.2. Expresiones útiles para el examen"
            hy="12.2. Քննության համար օգտակար արտահայտություններ"
            esClassName="font-display text-2xl font-bold"
            showActions={false}
          />
          <BilingualTable headers={['Español', 'Հայերեն']} rows={TEMA12_EXPRESSIONS} />
        </section>

        {/* TEMA 13 */}
        <section id="c2-t13" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="TEMA 13 · ԹԵՄԱ 13 · Carlos Ruiz Zafón — El palacio de la Medianoche"
            es="TEMA 13. Repaso del examen original"
            hy="ԹԵՄԱ 13. Բնօրինակ քննության կրկնություն"
          />
          <div className="space-y-4">
            {TEMA13_ORIGINAL_EXAM_QA.map((q) => (
              <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5">
                <ClickTranslate es={q.qEs} hy={q.qHy} />
                <AnswerReveal aEs={q.aEs} aHy={q.aHy} />
              </div>
            ))}
          </div>
        </section>

        {/* TEMA 14 */}
        <section id="c2-t14" className="scroll-mt-24 space-y-8">
          <SectionHeading
            kicker="TEMA 14 · ԹԵՄԱ 14 · Nivel: 1.º ESO · 10 puntos · 45–60 min"
            es="TEMA 14. Simulacro de examen"
            hy="ԹԵՄԱ 14. Փորձնական քննություն"
          />

          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="space-y-2 flex-1">
                <div className="text-xs font-semibold text-orange-700">Ejercicio 1 (3 puntos) · Lee el texto y contesta</div>
                <ClickTranslate
                  es={TEMA14_SIMULACRO_TEXT.titleEs}
                  hy={TEMA14_SIMULACRO_TEXT.titleHy}
                  esClassName="font-display text-2xl sm:text-3xl font-bold"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowFullSimTranslation((v) => !v)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-lg cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" />
                <span>
                  {showFullSimTranslation
                    ? 'Ocultar traducción — Թաքցնել թարգմանությունը'
                    : 'Traducción completa — Ամբողջ թարգմանությունը'}
                </span>
              </button>
            </div>

            <div className="space-y-5">
              {TEMA14_SIMULACRO_TEXT.paragraphs.map((p) => (
                <div key={p.num} className="space-y-2.5">
                  <ClickTranslate
                    es={p.es}
                    hy={p.hy}
                    highlight={p.highlight}
                  />
                  {showFullSimTranslation && (
                    <div className="px-5 py-4 bg-orange-50 border border-orange-200 rounded-xl text-lg text-slate-900 animate-reveal">
                      {p.hy}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-4">
              <div className="text-sm font-semibold text-slate-900">
                Preguntas y soluciones · Հարցեր և պատասխաններ
              </div>
              {TEMA14_SIMULACRO_TEXT.qa.map((q) => (
                <div key={q.id} className="p-4 border border-slate-200 rounded-xl">
                  <ClickTranslate es={q.qEs} hy={q.qHy} />
                  <AnswerReveal aEs={q.aEs} aHy={q.aHy} />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="space-y-2 flex-1">
                <ClickTranslate
                  es="Ejercicio 2. Identifica las figuras literarias. (3 puntos)"
                  hy="Վարժություն 2. Որոշի՛ր գեղարվեստական արտահայտչամիջոցները։"
                  esClassName="font-display text-2xl font-bold"
                  showActions={false}
                />
                <div className="flex items-center gap-4 text-sm font-mono-num text-slate-700">
                  <span>Aciertos — Ճիշտ: <strong className="text-slate-900">{simCorrectCount} / 18</strong></span>
                  <span aria-hidden="true">·</span>
                  <span>Puntuación — Միավորներ: <strong className="text-orange-700">{simPoints.toFixed(2)} / 3</strong></span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSimShowAnswers((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {simShowAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>
                    {simShowAnswers
                      ? 'Ocultar respuestas — Թաքցնել պատասխանները'
                      : 'Ver respuestas — Տեսնել պատասխանները'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSimFigs({});
                    setSimShowAnswers(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reiniciar — Զրոյացնել</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TEMA14_EX2_18_FIGURES.map((item) => {
                const chosen = simFigs[item.num] || '';
                const isRight = chosen === item.answer;
                const isWrong = chosen !== '' && !isRight;
                return (
                  <div
                    key={item.num}
                    className={`p-4 rounded-xl border space-y-3 ${
                      isRight
                        ? 'bg-emerald-50/40 border-emerald-300'
                        : isWrong
                        ? 'bg-rose-50/40 border-rose-300'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <ClickTranslate es={`${item.num}. ${item.es}`} hy={item.hy} showActions={false} />
                    <div className="flex items-center gap-2">
                      <select
                        value={chosen}
                        onChange={(e) => setSimFigs((prev) => ({ ...prev, [item.num]: e.target.value }))}
                        aria-label={`Figura literaria ${item.num}`}
                        className="flex-1 px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-orange-600"
                      >
                        <option value="">Selecciona la figura literaria…</option>
                        {ALL_FIGURE_NAMES.map((name) => (
                          <option key={name} value={name}>
                            {name}
                          </option>
                        ))}
                      </select>
                      {isRight && <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />}
                      {isWrong && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                    </div>
                    {(simShowAnswers || isWrong) && (
                      <div className="text-sm text-slate-900 bg-orange-50 border border-orange-300 rounded-lg px-4 py-2.5 animate-reveal">
                        <strong>{item.answer}</strong> — {item.justHy}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
