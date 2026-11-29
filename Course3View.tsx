import React, { useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {
  COURSE3_INTRO,
  GARDEN_TEXT,
  GARDEN_VOCABULARY,
  RESUMEN_PASO2_QA,
  RESUMEN_PASO3_PARTS,
  RESUMEN_PASO4_TABLE,
  RESUMEN_PASO5_STARTERS,
  RESUMEN_PASO6_CONNECTORS,
  RESUMEN_PASO7_OWN_WORDS,
  RESUMEN_PASO8_AVOID,
  EXAM3_CULTA_VS_POPULAR,
  EXAM3_GENRES_TABLE,
  EXAM3_NARRATIVE_ELEMENTS,
  GARDEN_FIGURES_15,
  GARDEN_EXAM_EXERCISES,
  GARDEN_INTERACTIVE_QUIZ,
  GARDEN_MEMORIZE_PHRASES,
  GARDEN_EVALUATION_ROWS,
} from '../data/course3Data';
import {
  ClickTranslate,
  AnswerReveal,
  BilingualTable,
  SectionHeading,
  StatusFeedback,
} from './StudyPrimitives';

const COURSE3_TOC = [
  { id: 'c3-s1', label: '1. El pequeño jardín' },
  { id: 'c3-s2', label: '2. ¿Cómo hacer un resumen?' },
  { id: 'c3-s3', label: '3. Examen (A–F)' },
  { id: 'c3-s4', label: '4. Figuras literarias (15)' },
  { id: 'c3-s5', label: '5. Ejercicio de examen (1–6)' },
  { id: 'c3-s6', label: '6. Examen interactivo (10)' },
  { id: 'c3-s7', label: '7. Frases para memorizar' },
  { id: 'c3-s8', label: '8. Evaluación y regla clave' },
];

export function Course3View() {
  const [showFullTranslation, setShowFullTranslation] = useState(false);

  // Interactive 10-question exam state (Section 6)
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number | undefined>>({});
  const [quizRevealCurrent, setQuizRevealCurrent] = useState<Record<number, boolean>>({});
  const [quizShowAllSummary, setQuizShowAllSummary] = useState(false);

  const currentQ = GARDEN_INTERACTIVE_QUIZ[quizIdx];
  const answeredCount = Object.values(quizAnswers).filter((v) => v !== undefined).length;
  const correctCount = GARDEN_INTERACTIVE_QUIZ.filter(
    (q) => quizAnswers[q.num] === q.correctIndex
  ).length;
  const selectedOpt = quizAnswers[currentQ.num];
  const isRevealed = Boolean(quizRevealCurrent[currentQ.num]);

  const handleSelectOption = (qNum: number, optIndex: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qNum]: optIndex }));
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizRevealCurrent({});
    setQuizShowAllSummary(false);
    setQuizIdx(0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 items-start">
      {/* Left Sticky TOC */}
      <aside className="hidden lg:block sticky top-24 bg-white border border-orange-200/80 rounded-xl p-4 shadow-xs">
        <div className="text-xs font-bold text-[#C2410C] mb-3 px-2">
          El jardín · Secciones 1–8
        </div>
        <nav className="space-y-0.5">
          {COURSE3_TOC.map((item) => (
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
          {COURSE3_TOC.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="px-3 py-1.5 text-xs font-medium bg-white border border-orange-200 rounded-lg text-[#44281B] hover:border-orange-500 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Hero Intro */}
        <header className="bg-white border border-orange-200/90 border-t-4 border-t-[#EA580C] rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="text-xs font-bold tracking-wide text-[#C2410C]">
            Lengua Castellana — 1.º ESO · El pequeño jardín de la esperanza
          </div>
          <ClickTranslate
            es={COURSE3_INTRO.titleEs}
            hy={COURSE3_INTRO.titleHy}
            variant="heading"
            esClassName="font-display text-2xl sm:text-3xl font-bold leading-snug"
          />
          <ClickTranslate es={COURSE3_INTRO.descEs} hy={COURSE3_INTRO.descHy} />
        </header>

        {/* SECTION 1: TEXTO PARA LEER + VOCABULARIO */}
        <section id="c3-s1" className="scroll-mt-24 space-y-8">
          <SectionHeading
            kicker="Sección 1 · Բաժին 1"
            es="1. Texto para leer"
            hy="Ընթերցանության տեքստ"
          />

          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-orange-100">
              <div className="space-y-1.5 flex-1">
                <div className="text-xs font-semibold text-[#C2410C]">
                  Relato · Պատմվածք
                </div>
                <ClickTranslate
                  es={GARDEN_TEXT.titleEs}
                  hy={GARDEN_TEXT.titleHy}
                  variant="heading"
                  esClassName="font-display text-2xl sm:text-3xl font-bold"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowFullTranslation((v) => !v)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#29170D] hover:bg-[#44281B] text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4" />
                <span>
                  {showFullTranslation
                    ? 'Ocultar traducción — Թաքցնել թարգմանությունը'
                    : 'Traducción al armenio — Ամբողջ թարգմանությունը'}
                </span>
              </button>
            </div>

            <div className="space-y-4">
              {GARDEN_TEXT.paragraphs.map((p) => (
                <div key={p.num} className="space-y-2">
                  <div className="flex gap-3 items-start">
                    <span className="font-mono-num text-sm font-semibold text-orange-400 pt-3.5 w-7 shrink-0">
                      §{p.num}
                    </span>
                    <div className="flex-1">
                      <ClickTranslate es={p.es} hy={p.hy} highlight={p.highlight} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {showFullTranslation && (
              <div className="mt-6 p-6 bg-[#FFF7ED] border border-orange-200 border-l-4 border-l-[#EA580C] rounded-xl space-y-3 animate-reveal">
                <div className="text-sm font-bold text-[#9A3412]">
                  Traducción al armenio — Թարգմանություն հայերեն ({GARDEN_TEXT.titleHy})
                </div>
                {GARDEN_TEXT.paragraphs.map((p) => (
                  <p key={p.num} className="text-lg text-[#29170D] leading-relaxed">
                    {p.hy}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <ClickTranslate
              es="Vocabulario"
              hy="Բառապաշար"
              variant="heading"
              esClassName="font-display text-2xl font-bold"
              showActions={false}
            />
            <BilingualTable headers={['Español', 'Հայերեն']} rows={GARDEN_VOCABULARY} />
          </div>
        </section>

        {/* SECTION 2: ¿CÓMO HACER UN RESUMEN? (PASOS 1–8) */}
        <section id="c3-s2" className="scroll-mt-24 space-y-8">
          <SectionHeading
            kicker="Sección 2 · Բաժին 2"
            es="2. ¿Cómo hacer un resumen?"
            hy="Ինչպե՞ս կազմել տեքստի ամփոփումը"
          />

          {/* Paso 1 */}
          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 space-y-4 shadow-xs">
            <ClickTranslate
              es="Paso 1. Leer y comprender el texto"
              hy="Քայլ 1. Կարդալ և հասկանալ տեքստը։"
              variant="heading"
              esClassName="font-display text-xl sm:text-2xl font-bold"
              showActions={false}
            />
            <ClickTranslate
              es="Primero, debemos leer el texto completo para comprender qué sucede, quiénes son los personajes y cuál es el mensaje principal."
              hy="Սկզբում պետք է ամբողջությամբ կարդալ տեքստը և հասկանալ, թե ինչ է տեղի ունենում, ովքեր են գլխավոր հերոսները և որն է տեքստի հիմնական ասելիքը։"
            />
            <ClickTranslate
              es="No hace falta preocuparse si algunas palabras son desconocidas. Lo importante es comprender el sentido general."
              hy="Պետք չէ անհանգստանալ, եթե որոշ բառեր անծանոթ են։ Կարևոր է հասկանալ ընդհանուր իմաստը։"
            />
          </div>

          {/* Paso 2 */}
          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 space-y-5 shadow-xs">
            <ClickTranslate
              es="Paso 2. Responder a las preguntas principales"
              hy="Քայլ 2. Պատասխանել հիմնական հարցերին։"
              variant="heading"
              esClassName="font-display text-xl sm:text-2xl font-bold"
              showActions={false}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {RESUMEN_PASO2_QA.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#FFFDFB] border border-orange-200/80 rounded-xl space-y-2"
                >
                  <ClickTranslate es={item.qEs} hy={item.qHy} showActions={false} />
                  <AnswerReveal aEs={item.aEs} aHy={item.aHy} />
                </div>
              ))}
            </div>
            <ClickTranslate
              es="Las respuestas a estas preguntas ya nos ayudan a construir el resumen."
              hy="Այս հարցերի պատասխաններն արդեն օգնում են կազմել ամփոփումը։"
            />
          </div>

          {/* Paso 3 */}
          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 space-y-5 shadow-xs">
            <ClickTranslate
              es="Paso 3. Dividir el texto en tres partes"
              hy="Քայլ 3. Տեքստը բաժանել երեք մասի։"
              variant="heading"
              esClassName="font-display text-xl sm:text-2xl font-bold"
              showActions={false}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {RESUMEN_PASO3_PARTS.map((part) => (
                <div
                  key={part.num}
                  className="p-5 bg-[#FFFDFB] border border-orange-200/90 border-t-4 border-t-[#EA580C] rounded-xl space-y-3"
                >
                  <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#EA580C] text-white font-mono-num font-bold text-sm">
                    {part.num}
                  </div>
                  <ClickTranslate
                    es={part.titleEs}
                    hy={part.titleHy}
                    variant="heading"
                    esClassName="font-display text-xl font-bold"
                    showActions={false}
                  />
                  <ClickTranslate es={part.es} hy={part.hy} showActions={false} />
                </div>
              ))}
            </div>
          </div>

          {/* Paso 4 */}
          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 space-y-5 shadow-xs">
            <ClickTranslate
              es="Paso 4. Eliminar la información secundaria"
              hy="Քայլ 4. Հեռացնել երկրորդական տեղեկությունները։"
              variant="heading"
              esClassName="font-display text-xl sm:text-2xl font-bold"
              showActions={false}
            />
            <ClickTranslate
              es="En un resumen no debemos contar todos los detalles del texto. Solo debemos incluir los acontecimientos principales."
              hy="Ամփոփման մեջ չպետք է պատմել բոլոր մանրամասները։ Պետք է պահպանել միայն գլխավոր իրադարձությունները։"
            />
            <div className="overflow-x-auto border border-orange-200/80 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FFF1E6] border-b border-orange-200 text-sm font-bold text-[#9A3412]">
                    <th className="py-3.5 px-4">Información importante · Կարևոր տեղեկություն</th>
                    <th className="py-3.5 px-4">Información secundaria · Երկրորդական տեղեկություն</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-orange-100">
                  {RESUMEN_PASO4_TABLE.map((row, i) => (
                    <tr key={i}>
                      <td className="p-3 align-top">
                        <ClickTranslate es={row.impEs} hy={row.impHy} showActions={false} />
                      </td>
                      <td className="p-3 align-top">
                        <ClickTranslate es={row.secEs} hy={row.secHy} showActions={false} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ClickTranslate
              es="Los datos de la primera columna son esenciales para comprender el sentido de la historia, mientras que los detalles de la segunda columna pueden omitirse en el resumen."
              hy="Առաջին սյունակի տեղեկությունները կարևոր են պատմության իմաստը հասկանալու համար, իսկ երկրորդ սյունակի մանրամասները կարելի է չգրել ամփոփման մեջ։"
            />
          </div>

          {/* Paso 5 */}
          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 space-y-5 shadow-xs">
            <ClickTranslate
              es="Paso 5. Aprender a comenzar un resumen"
              hy="Քայլ 5. Սովորել, թե ինչպես սկսել ամփոփումը։"
              variant="heading"
              esClassName="font-display text-xl sm:text-2xl font-bold"
              showActions={false}
            />
            <ClickTranslate
              es="Esto es especialmente importante en el examen, cuando el estudiante no sabe cómo escribir la primera frase."
              hy="Սա հատկապես կարևոր է քննության ժամանակ, երբ աշակերտը չի իմանում, թե ինչպես գրել առաջին նախադասությունը։"
            />
            <BilingualTable headers={['Español', 'Հայերեն']} rows={RESUMEN_PASO5_STARTERS} />
            <div className="space-y-2 pt-1">
              <div className="text-xs font-bold text-[#C2410C]">Ejemplo · Օրինակ</div>
              <ClickTranslate
                es="El texto cuenta la historia de un joven llamado Daniel que decide ayudar a una anciana."
                hy="Տեքստը պատմում է Դանիել անունով մի երիտասարդի մասին, որը որոշում է օգնել տարեց մի կնոջ։"
              />
            </div>
          </div>

          {/* Paso 6 */}
          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 space-y-5 shadow-xs">
            <ClickTranslate
              es="Paso 6. Utilizar conectores"
              hy="Քայլ 6. Օգտագործել կապակցող բառեր։"
              variant="heading"
              esClassName="font-display text-xl sm:text-2xl font-bold"
              showActions={false}
            />
            <ClickTranslate
              es="Los conectores sirven para unir las ideas y organizar el resumen."
              hy="Կապակցող բառերը օգնում են միացնել մտքերը և ճիշտ կառուցել ամփոփումը։"
            />
            <BilingualTable headers={['Conector', 'Հայերեն']} rows={RESUMEN_PASO6_CONNECTORS} />
            <div className="space-y-2 pt-1">
              <div className="text-xs font-bold text-[#C2410C]">Ejemplo · Օրինակ</div>
              <ClickTranslate
                es="Al principio, Elena está triste porque no puede cuidar de su jardín. Después, Daniel decide ayudarla con sus amigos. Finalmente, Elena recupera su alegría."
                hy="Սկզբում Ելենան տխուր է, քանի որ չի կարող խնամել իր այգին։ Հետո Դանիելը որոշում է ընկերների հետ օգնել նրան։ Ի վերջո Ելենան վերագտնում է իր ուրախությունը։"
              />
            </div>
          </div>

          {/* Paso 7 */}
          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 space-y-5 shadow-xs">
            <ClickTranslate
              es="Paso 7. Escribir con tus propias palabras"
              hy="Քայլ 7. Գրել սեփական բառերով։"
              variant="heading"
              esClassName="font-display text-xl sm:text-2xl font-bold"
              showActions={false}
            />
            <ClickTranslate
              es="En el examen no hay que copiar literalmente las frases del texto. Es necesario expresar la misma idea de manera más sencilla y breve."
              hy="Քննության ժամանակ պետք չէ բառացի արտագրել տեքստի նախադասությունները։ Անհրաժեշտ է նույն միտքն արտահայտել ավելի պարզ և կարճ ձևով։"
            />
            <div className="overflow-x-auto border border-orange-200/80 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FFF1E6] border-b border-orange-200 text-sm font-bold text-[#9A3412]">
                    <th className="py-3.5 px-4">Texto original · Բնօրինակ տեքստ</th>
                    <th className="py-3.5 px-4">Con nuestras palabras · Սեփական բառերով</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-orange-100">
                  {RESUMEN_PASO7_OWN_WORDS.map((row, i) => (
                    <tr key={i}>
                      <td className="p-3 align-top">
                        <ClickTranslate es={row.origEs} hy={row.origHy} showActions={false} />
                      </td>
                      <td className="p-3 align-top">
                        <ClickTranslate es={row.ownEs} hy={row.ownHy} showActions={false} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Paso 8 */}
          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 space-y-6 shadow-xs">
            <ClickTranslate
              es="Paso 8. Escribir el resumen completo"
              hy="Քայլ 8. Գրել ամբողջական ամփոփումը։"
              variant="heading"
              esClassName="font-display text-xl sm:text-2xl font-bold"
              showActions={false}
            />
            <div className="space-y-2">
              <div className="text-xs font-bold text-emerald-700">
                Resumen correcto para el examen · Ճիշտ ամփոփում քննության համար
              </div>
              <ClickTranslate
                es="El texto cuenta la historia de Daniel, un joven que descubre que una anciana llamada Elena no puede cuidar de su jardín. Daniel decide ayudarla con sus amigos y juntos recuperan las plantas y las flores. Gracias a ellos, Elena recupera su alegría. Finalmente, Daniel comprende que los pequeños actos de bondad pueden cambiar la vida de otras personas."
                hy="Տեքստը պատմում է Դանիել անունով մի երիտասարդի մասին, որը հասկանում է, որ Ելենա անունով տարեց կինը չի կարող խնամել իր այգին։ Դանիելը որոշում է ընկերների հետ օգնել նրան, և նրանք միասին վերականգնում են բույսերն ու ծաղիկները։ Նրանց շնորհիվ Ելենան վերագտնում է իր ուրախությունը։ Ի վերջո Դանիելը հասկանում է, որ փոքրիկ բարի արարքները կարող են փոխել ուրիշների կյանքը։"
              />
            </div>

            <div className="space-y-4 pt-3 border-t border-orange-100">
              <ClickTranslate
                es="¿Qué debemos evitar?"
                hy="Ինչի՞ց պետք է խուսափել։"
                variant="heading"
                esClassName="font-display text-xl font-bold"
                showActions={false}
              />
              <div className="overflow-x-auto border border-orange-200/80 rounded-xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FFF1E6] border-b border-orange-200 text-sm font-bold text-[#9A3412]">
                      <th className="py-3.5 px-4">Incorrecto — Սխալ</th>
                      <th className="py-3.5 px-4">Correcto — Ճիշտ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-orange-100">
                    {RESUMEN_PASO8_AVOID.map((row, i) => (
                      <tr key={i}>
                        <td className="p-3 align-top bg-rose-50/40">
                          <ClickTranslate es={row.wrongEs} hy={row.wrongHy} showActions={false} />
                        </td>
                        <td className="p-3 align-top bg-emerald-50/40">
                          <ClickTranslate es={row.rightEs} hy={row.rightHy} showActions={false} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ClickTranslate
                es="En el resumen no escribimos nuestra opinión personal, a menos que la pregunta lo pida expresamente. Podemos escribir en tiempo presente manteniendo siempre la coherencia de los tiempos verbales."
                hy="Ամփոփման մեջ անձնական կարծիք չենք գրում, եթե հարցը հատուկ չի պահանջում դա։ Կարելի է գրել ներկա ժամանակով՝ պահպանելով ժամանակաձևերի հետևողականությունը։"
              />
            </div>
          </div>
        </section>

        {/* SECTION 3: EXAMEN DE COMPRENSIÓN LECTORA (A–F) */}
        <section id="c3-s3" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="Sección 3 · Բաժին 3"
            es="3. Examen de comprensión lectora"
            hy="Ընթերցած տեքստի ընկալման քննություն"
          />

          <ClickTranslate
            es="Las preguntas siguen exactamente el modelo oficial A–F del examen."
            hy="Հարցերը կազմված են քննության պաշտոնական A–F նմուշով։"
          />

          {/* Question A */}
          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 space-y-4 shadow-xs">
            <div className="text-xs font-bold text-[#C2410C]">Pregunta A · 1 punto</div>
            <ClickTranslate
              es="A) Resume el texto. (1 punto)"
              hy="Ամփոփի՛ր տեքստը։ (1 միավոր)"
              variant="heading"
              esClassName="font-display text-xl sm:text-2xl font-bold"
              showActions={false}
            />
            <AnswerReveal
              aEs="El texto narra la historia de Daniel, que decide ayudar a Elena porque ella no puede cuidar de su jardín. Con la ayuda de sus amigos, recupera el jardín y devuelve la alegría a la anciana. Daniel aprende que los pequeños gestos de bondad pueden cambiar la vida de los demás."
              aHy="Տեքստը պատմում է Դանիելի մասին, որը որոշում է օգնել Ելենային, քանի որ նա չի կարող խնամել իր այգին։ Ընկերների օգնությամբ նա վերականգնում է այգին և ուրախություն պարգևում տարեց կնոջը։ Դանիելը հասկանում է, որ փոքրիկ բարի արարքները կարող են փոխել ուրիշների կյանքը։"
            />
          </div>

          {/* Question B */}
          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 space-y-5 shadow-xs">
            <div className="text-xs font-bold text-[#C2410C]">Pregunta B · 1 punto</div>
            <ClickTranslate
              es="B) Justifica si este texto pertenece a la literatura culta o popular y por qué. (1 punto)"
              hy="Հիմնավորի՛ր, թե արդյոք այս տեքստը պատկանում է հեղինակային (գրավոր) գրականությանը, թե ժողովրդական գրականությանը և ինչու։"
              variant="heading"
              esClassName="font-display text-xl sm:text-2xl font-bold"
              showActions={false}
            />

            <div className="space-y-3">
              <div className="text-xs font-bold text-[#9A3412]">Explicación · Բացատրություն</div>
              <div className="overflow-x-auto border border-orange-200/80 rounded-xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FFF1E6] border-b border-orange-200 text-sm font-bold text-[#9A3412]">
                      <th className="py-3 px-4">Literatura culta · Հեղինակային գրականություն</th>
                      <th className="py-3 px-4">Literatura popular · Ժողովրդական գրականություն</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-orange-100">
                    {EXAM3_CULTA_VS_POPULAR.map((row, i) => (
                      <tr key={i}>
                        <td className="p-3 align-top">
                          <ClickTranslate es={row.cultaEs} hy={row.cultaHy} showActions={false} />
                        </td>
                        <td className="p-3 align-top">
                          <ClickTranslate es={row.popEs} hy={row.popHy} showActions={false} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-[#C2410C]">Fórmula para recordar · Հիշելու բանաձև</div>
              <ClickTranslate
                es="Este texto pertenece a la literatura culta porque presenta..., utiliza... y tiene..."
                hy="Այս տեքստը պատկանում է հեղինակային գրականությանը, քանի որ ներկայացնում է..., օգտագործում է... և ունի...։"
              />
            </div>

            <AnswerReveal
              aEs="Este texto pertenece a la literatura culta porque es un relato de creación escrita, presenta un lenguaje elaborado y utiliza recursos literarios como la metáfora y la personificación. No pertenece a la tradición oral popular."
              aHy="Այս տեքստը պատկանում է հեղինակային գրականությանը, քանի որ այն գրավոր ստեղծագործություն է, ունի մշակված լեզու և պարունակում է գեղարվեստական միջոցներ, ինչպիսիք են փոխաբերությունը և անձնավորումը։ Այն չի պատկանում ժողովրդական բանավոր ավանդույթին։"
            />
          </div>

          {/* Question C */}
          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 space-y-5 shadow-xs">
            <div className="text-xs font-bold text-[#C2410C]">Pregunta C · 1 punto</div>
            <ClickTranslate
              es="C) Explica con tus palabras las dos expresiones subrayadas en el texto. (1 punto)"
              hy="Սեփական բառերով բացատրի՛ր տեքստում ընդգծված երկու արտահայտությունները։"
              variant="heading"
              esClassName="font-display text-xl sm:text-2xl font-bold"
              showActions={false}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#FFFDFB] border border-orange-200 rounded-xl space-y-3">
                <div className="text-xs font-bold text-[#C2410C]">Primera expresión · Առաջին արտահայտություն</div>
                <ClickTranslate
                  es="«El viento cantaba entre los árboles»."
                  hy="Քամին երգում էր ծառերի միջով։"
                />
                <AnswerReveal
                  aEs="Significa que el viento producía un sonido agradable al pasar entre los árboles. El viento no canta realmente."
                  aHy="Դա նշանակում է, որ քամին ծառերի միջով անցնելիս հաճելի ձայն էր առաջացնում։ Քամին իրականում չի երգում։"
                />
              </div>

              <div className="p-4 bg-[#FFFDFB] border border-orange-200 rounded-xl space-y-3">
                <div className="text-xs font-bold text-[#C2410C]">Segunda expresión · Երկրորդ արտահայտություն</div>
                <ClickTranslate
                  es="«La bondad era una luz capaz de iluminar los días más oscuros»."
                  hy="Բարությունը լույս էր, որը կարող էր լուսավորել ամենամութ օրերը։"
                />
                <AnswerReveal
                  aEs="Significa que la bondad puede ayudar a las personas a superar los momentos difíciles y recuperar la esperanza y la alegría."
                  aHy="Դա նշանակում է, որ բարությունը կարող է օգնել մարդկանց հաղթահարել դժվար պահերը և վերագտնել հույսն ու ուրախությունը։"
                  extraNoteEs="Aquí la palabra «luz» significa esperanza y alegría, y «los días más oscuros» son los momentos difíciles de la vida."
                  extraNoteHy="Այստեղ «լույս» բառը նշանակում է հույս և ուրախություն, իսկ «մութ օրերը»՝ կյանքի դժվար պահեր։"
                />
              </div>
            </div>
          </div>

          {/* Question D */}
          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 space-y-5 shadow-xs">
            <div className="text-xs font-bold text-[#C2410C]">Pregunta D · 1 punto</div>
            <ClickTranslate
              es="D) ¿Dirías que las expresiones que acabas de explicar son alguna figura literaria? ¿Cuál? Justifica tu respuesta. (1 punto)"
              hy="Կասե՞ս, որ նախորդ արտահայտությունները գեղարվեստական միջոցներ են։ Որո՞նք։ Հիմնավորի՛ր պատասխանդ։"
              variant="heading"
              esClassName="font-display text-xl sm:text-2xl font-bold"
              showActions={false}
            />

            <div className="space-y-3 p-4 bg-[#FFF7ED] border border-orange-200 rounded-xl">
              <div className="text-xs font-bold text-[#9A3412]">
                Cómo justificar una figura literaria · Ինչպե՞ս հիմնավորել գեղարվեստական միջոցը
              </div>
              <ClickTranslate
                es="Es una personificación porque se atribuyen características humanas a..."
                hy="Սա անձնավորում է, քանի որ մարդկային հատկանիշներ են վերագրվում...։"
              />
              <ClickTranslate
                es="Es una metáfora porque se identifica un elemento con otro..."
                hy="Սա փոխաբերություն է, քանի որ մի երևույթ նույնացվում է մեկ ուրիշի հետ...։"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#FFFDFB] border border-orange-200 rounded-xl space-y-3">
                <ClickTranslate
                  es="«El viento cantaba entre los árboles»."
                  hy="Քամին երգում էր ծառերի միջով։"
                />
                <AnswerReveal
                  aEs="Personificación: es una personificación porque se atribuye al viento una acción propia de los seres humanos: cantar."
                  aHy="Անձնավորում (Personificación). սա անձնավորում է, քանի որ քամուն վերագրվում է մարդուն բնորոշ գործողություն՝ երգելը։"
                />
              </div>

              <div className="p-4 bg-[#FFFDFB] border border-orange-200 rounded-xl space-y-3">
                <ClickTranslate
                  es="«La bondad era una luz»."
                  hy="Բարությունը լույս էր։"
                />
                <AnswerReveal
                  aEs="Metáfora: es una metáfora porque se identifica la bondad con la luz para expresar que puede aportar esperanza, sin utilizar la palabra «como»."
                  aHy="Փոխաբերություն (Metáfora). սա փոխաբերություն է, քանի որ բարությունը նույնացվում է լույսի հետ՝ արտահայտելու համար, որ այն կարող է հույս պարգևել։ Այստեղ չի օգտագործվում «como»՝ «ինչպես» բառը։"
                />
              </div>
            </div>
          </div>

          {/* Question E */}
          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 space-y-5 shadow-xs">
            <div className="text-xs font-bold text-[#C2410C]">Pregunta E · 1 punto</div>
            <ClickTranslate
              es="E) ¿A qué género literario pertenece el texto? Justifica tu respuesta con ejemplos del texto. (1 punto)"
              hy="Ո՞ր գրական ժանրին է պատկանում տեքստը։ Հիմնավորի՛ր պատասխանդ տեքստից վերցված օրինակներով։"
              variant="heading"
              esClassName="font-display text-xl sm:text-2xl font-bold"
              showActions={false}
            />

            <div className="space-y-3">
              <div className="text-xs font-bold text-[#9A3412]">
                Los tres géneros literarios · Երեք հիմնական գրական ժանրերը
              </div>
              <BilingualTable
                headers={['Género', 'Հայերեն', 'Características · Հատկանիշներ']}
                rows={EXAM3_GENRES_TABLE}
              />
            </div>

            <div className="space-y-3">
              <div className="text-xs font-bold text-[#9A3412]">
                Elementos narrativos del texto · Տեքստի պատմողական տարրերը
              </div>
              <BilingualTable
                headers={['Elemento', 'Հայերեն', 'Respuesta · Պատասխան']}
                rows={EXAM3_NARRATIVE_ELEMENTS}
              />
            </div>

            <AnswerReveal
              aEs="El texto pertenece al género narrativo porque un narrador cuenta una historia en la que intervienen personajes como Daniel, Elena y sus amigos. Los acontecimientos suceden en un tiempo y un lugar determinados. Por ejemplo: «Al día siguiente, Daniel llegó acompañado de sus amigos»."
              aHy="Տեքստը պատկանում է պատմողական ժանրին, քանի որ պատմողը ներկայացնում է մի պատմություն, որին մասնակցում են Դանիելը, Ելենան և նրա ընկերները։ Դեպքերը տեղի են ունենում որոշակի ժամանակում և վայրում։ Օրինակ՝ «Հաջորդ օրը Դանիելը եկավ իր ընկերների հետ»։"
            />
          </div>

          {/* Question F */}
          <div className="bg-white border border-orange-200/80 rounded-2xl p-6 space-y-5 shadow-xs">
            <div className="text-xs font-bold text-[#C2410C]">Pregunta F · 1 punto</div>
            <ClickTranslate
              es="F) ¿Dirías que este texto tiene lenguaje literario? Justifica tu respuesta. (1 punto)"
              hy="Կասե՞ս, որ այս տեքստում օգտագործվում է գեղարվեստական լեզու։ Հիմնավորի՛ր պատասխանդ։"
              variant="heading"
              esClassName="font-display text-xl sm:text-2xl font-bold"
              showActions={false}
            />

            <div className="p-4 bg-[#FFF7ED] border border-orange-200 rounded-xl space-y-2">
              <div className="text-xs font-bold text-[#9A3412]">
                ¿Qué es el lenguaje literario? · Ի՞նչ է գեղարվեստական լեզուն
              </div>
              <ClickTranslate
                es="El lenguaje literario utiliza las palabras de una manera expresiva y artística para transmitir emociones, crear belleza y despertar la imaginación del lector."
                hy="Գեղարվեստական լեզուն բառերի արտահայտիչ և ստեղծագործական կիրառությունն է՝ զգացմունքներ փոխանցելու, գեղեցկություն ստեղծելու և ընթերցողի երևակայությունն արթնացնելու համար։"
              />
            </div>

            <AnswerReveal
              aEs="Sí, el texto utiliza lenguaje literario porque transmite emociones, emplea expresiones figuradas y contiene recursos literarios. Por ejemplo, «El viento cantaba entre los árboles» es una personificación y «La bondad era una luz» es una metáfora."
              aHy="Այո՛, տեքստում օգտագործվում է գեղարվեստական լեզու, քանի որ այն փոխանցում է զգացմունքներ, օգտագործում պատկերավոր արտահայտություններ և պարունակում գեղարվեստական միջոցներ։ Օրինակ՝ «Քամին երգում էր ծառերի միջով» արտահայտությունն անձնավորում է, իսկ «Բարությունը լույս էր» արտահայտությունը՝ փոխաբերություն։"
            />
          </div>
        </section>

        {/* SECTION 4: FIGURAS LITERARIAS (15) */}
        <section id="c3-s4" className="scroll-mt-24 space-y-5">
          <SectionHeading
            kicker="Sección 4 · Բաժին 4"
            es="4. Figuras literarias"
            hy="Գեղարվեստական միջոցներ"
          />
          <ClickTranslate
            es="Es fundamental distinguir muy bien estas figuras para que en el examen el estudiante pueda no solo indicar la respuesta correcta, sino también explicarla."
            hy="Սրանք անհրաժեշտ է շատ լավ տարբերել, որպեսզի քննության ժամանակ աշակերտը կարողանա ոչ միայն նշել ճիշտ պատասխանը, այլև բացատրել այն։"
          />
          <BilingualTable
            headers={['Figura literaria', 'Բացատրություն', 'Ejemplo · Օրինակ']}
            rows={GARDEN_FIGURES_15}
          />
        </section>

        {/* SECTION 5: EJERCICIO COMO EN EL EXAMEN (6 FRASES, 3 PUNTOS) */}
        <section id="c3-s5" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="Sección 5 · Բաժին 5 · 3 puntos"
            es="5. Ejercicio como en el examen"
            hy="Գտի՛ր գեղարվեստական միջոցները (3 միավոր)"
          />
          <ClickTranslate
            es="Busca las figuras literarias de las siguientes frases y justifica tu respuesta."
            hy="Գտի՛ր հետևյալ նախադասությունների գեղարվեստական միջոցները և հիմնավորի՛ր պատասխանդ։"
          />
          <div className="space-y-4">
            {GARDEN_EXAM_EXERCISES.map((item) => (
              <div
                key={item.num}
                className="bg-white border border-orange-200/80 rounded-2xl p-5 sm:p-6 space-y-3 shadow-xs"
              >
                <div className="text-xs font-bold text-[#C2410C]">
                  Frase {item.num} · 0,5 puntos
                </div>
                <ClickTranslate
                  es={`${item.num}. ${item.sentenceEs}`}
                  hy={item.sentenceHy}
                />
                <AnswerReveal aEs={item.answerEs} aHy={item.answerHy} />
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6: EXAMEN INTERACTIVO (10 PREGUNTAS) */}
        <section id="c3-s6" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="Sección 6 · Բաժին 6 · 10 preguntas"
            es="6. Examen interactivo"
            hy="Ինքնուրույն ստուգում"
          />
          <ClickTranslate
            es="El estudiante debe elegir primero la respuesta por su cuenta, después comprobarla y leer la explicación."
            hy="Աշակերտը պետք է սկզբում ինքնուրույն ընտրի պատասխանը, ապա ստուգի այն և կարդա բացատրությունը։"
          />

          <div className="bg-white border border-orange-200/90 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
            {/* Quiz Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-orange-100">
              <div>
                <div className="text-sm font-bold text-[#C2410C]">
                  Examen de Lengua · 1.º ESO
                </div>
                <div className="text-xs font-medium text-[#7C2D12] mt-0.5 font-mono-num">
                  {answeredCount}/10 respondidas · {correctCount}/10 correctas
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuizShowAllSummary((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-orange-300 bg-[#FFF7ED] text-[#9A3412] hover:bg-[#FFEDD5] cursor-pointer"
                >
                  {quizShowAllSummary ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>
                    {quizShowAllSummary
                      ? 'Ocultar todas — Թաքցնել բոլորը'
                      : 'Ver todas las respuestas — Տեսնել բոլոր պատասխանները'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-orange-200 bg-white text-[#44281B] hover:bg-[#FFF1E6] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reiniciar · Սկսել նորից</span>
                </button>
              </div>
            </div>

            {/* Question Stepper Pills */}
            <div className="flex flex-wrap gap-1.5">
              {GARDEN_INTERACTIVE_QUIZ.map((q, idx) => {
                const ans = quizAnswers[q.num];
                const isCurr = idx === quizIdx;
                let pillStyle = 'bg-white border-orange-200 text-[#44281B] hover:border-orange-400';
                if (ans !== undefined) {
                  pillStyle =
                    ans === q.correctIndex
                      ? 'bg-emerald-100 border-emerald-400 text-emerald-900'
                      : 'bg-rose-100 border-rose-400 text-rose-900';
                }
                if (isCurr) {
                  pillStyle += ' ring-2 ring-[#EA580C] ring-offset-1 font-bold';
                }
                return (
                  <button
                    key={q.num}
                    type="button"
                    onClick={() => setQuizIdx(idx)}
                    className={`w-9 h-9 rounded-lg border text-xs font-mono-num transition-all cursor-pointer ${pillStyle}`}
                  >
                    {q.num}
                  </button>
                );
              })}
            </div>

            {/* Active Question Card */}
            <div className="space-y-4">
              <div className="text-xs font-bold text-[#9A3412] font-mono-num">
                Pregunta {currentQ.num} de {GARDEN_INTERACTIVE_QUIZ.length}
              </div>

              <ClickTranslate
                es={currentQ.sentenceEs}
                hy={currentQ.sentenceHy}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {currentQ.options.map((opt, oIdx) => {
                  const isPicked = selectedOpt === oIdx;
                  const isRight = oIdx === currentQ.correctIndex;
                  const showResult = selectedOpt !== undefined || isRevealed;

                  let btnClass =
                    'bg-white border-orange-200 text-[#1F140E] hover:bg-[#FFF7ED] hover:border-[#EA580C]';
                  if (showResult) {
                    if (isRight) {
                      btnClass = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                    } else if (isPicked && !isRight) {
                      btnClass = 'bg-rose-50 border-rose-500 text-rose-950 font-semibold';
                    } else {
                      btnClass = 'bg-white/60 border-orange-100 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectOption(currentQ.num, oIdx)}
                      className={`px-4 py-3.5 text-left text-base sm:text-lg font-medium rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between gap-2 ${btnClass}`}
                    >
                      <span>{opt}</span>
                      {showResult && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                      {showResult && isPicked && !isRight && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Reveal Answer Button */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setQuizRevealCurrent((prev) => ({
                      ...prev,
                      [currentQ.num]: !prev[currentQ.num],
                    }))
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white transition-colors cursor-pointer"
                >
                  {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  <span>
                    {isRevealed
                      ? 'Ocultar respuesta — Թաքցնել պատասխանը'
                      : 'Ver respuesta — Տեսնել պատասխանը'}
                  </span>
                </button>
              </div>

              {(selectedOpt !== undefined || isRevealed) && (
                <StatusFeedback
                  correct={selectedOpt === undefined ? true : selectedOpt === currentQ.correctIndex}
                  textEs={`${currentQ.options[currentQ.correctIndex]}. ${currentQ.explanationEs}`}
                  textHy={currentQ.explanationHy}
                />
              )}

              {/* Prev / Next Navigation */}
              <div className="flex items-center justify-between pt-4 border-t border-orange-100">
                <button
                  type="button"
                  onClick={() => setQuizIdx((i) => Math.max(0, i - 1))}
                  disabled={quizIdx === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg border border-orange-300 bg-white text-[#7C2D12] hover:bg-[#FFF1E6] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Anterior</span>
                </button>

                <button
                  type="button"
                  onClick={() => setQuizIdx((i) => Math.min(GARDEN_INTERACTIVE_QUIZ.length - 1, i + 1))}
                  disabled={quizIdx === GARDEN_INTERACTIVE_QUIZ.length - 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>Siguiente</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Optional Full 10-Question Answer Key */}
            {quizShowAllSummary && (
              <div className="pt-5 border-t border-orange-200 space-y-3 animate-reveal">
                <div className="text-sm font-bold text-[#9A3412]">
                  Respuestas del examen interactivo (1–10) · Թեստի բոլոր պատասխանները
                </div>
                {GARDEN_INTERACTIVE_QUIZ.map((q) => (
                  <div key={q.num} className="p-4 bg-[#FFF7ED] border border-orange-200 rounded-xl space-y-2">
                    <ClickTranslate es={`${q.num}. ${q.sentenceEs}`} hy={q.sentenceHy} showActions={false} />
                    <ClickTranslate
                      es={`Respuesta: ${q.options[q.correctIndex]}. ${q.explanationEs}`}
                      hy={`Պատասխան. ${q.options[q.correctIndex]} — ${q.explanationHy}`}
                      showActions={false}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 7: FRASES QUE DEBES MEMORIZAR */}
        <section id="c3-s7" className="scroll-mt-24 space-y-5">
          <SectionHeading
            kicker="Sección 7 · Բաժին 7"
            es="7. Frases que debes memorizar antes del examen"
            hy="Արտահայտություններ, որոնք պետք է անգիր սովորել քննությունից առաջ"
          />
          <BilingualTable headers={['Español', 'Հայերեն']} rows={GARDEN_MEMORIZE_PHRASES} />
        </section>

        {/* SECTION 8: ¿CÓMO SE EVALÚA EL EXAMEN? + REGLA MÁS IMPORTANTE */}
        <section id="c3-s8" className="scroll-mt-24 space-y-6">
          <SectionHeading
            kicker="Sección 8 · Բաժին 8"
            es="8. ¿Cómo se evalúa el examen?"
            hy="Ինչպե՞ս է գնահատվում քննությունը"
          />

          <BilingualTable
            headers={['Apartado', 'Բաժին', 'Puntos']}
            rows={GARDEN_EVALUATION_ROWS}
          />

          <ClickTranslate
            es="En el modelo del examen oficial los apartados suman 9 puntos. El examen interactivo anterior está diseñado sobre 10 puntos para practicar de forma autónoma."
            hy="Քննության պաշտոնական նմուշում առաջադրանքները կազմում են 9 միավոր։ Վերևի ինտերակտիվ թեստը լրացուցիչ կազմված է 10 միավորով՝ ինքնուրույն պարապելու համար։"
          />

          <div className="bg-white border border-orange-200/90 border-t-4 border-t-[#EA580C] rounded-2xl p-6 sm:p-8 space-y-5 shadow-xs">
            <ClickTranslate
              es="La regla más importante del examen"
              hy="Ամենակարևոր կանոնը քննության ժամանակ"
              variant="heading"
              esClassName="font-display text-2xl font-bold"
              showActions={false}
            />
            <ClickTranslate
              es="Si en la pregunta dice «Justifica tu respuesta», no basta con indicar solo el nombre. También es imprescindible explicar por qué es correcta y, siempre que sea posible, aportar un ejemplo del texto."
              hy="Եթե հարցում գրված է «Justifica tu respuesta», միայն պատասխանը նշելը բավարար չէ։ Անհրաժեշտ է նաև բացատրել, թե ինչու է այն ճիշտ, և հնարավորության դեպքում օրինակ բերել տեքստից։"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 bg-rose-50/70 border border-rose-200 rounded-xl space-y-2.5">
                <div className="text-xs font-bold text-rose-700 flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" />
                  <span>Respuesta incompleta — Ոչ ամբողջական պատասխան</span>
                </div>
                <ClickTranslate es="Es una metáfora." hy="Սա փոխաբերություն է։" showActions={false} />
              </div>

              <div className="p-5 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2.5">
                <div className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Respuesta completa — Ամբողջական պատասխան</span>
                </div>
                <ClickTranslate
                  es="Es una metáfora porque se identifica la bondad con la luz para expresar que puede aportar esperanza a las personas."
                  hy="Սա փոխաբերություն է, քանի որ բարությունը նույնացվում է լույսի հետ՝ արտահայտելու համար, որ այն կարող է մարդկանց հույս պարգևել։"
                />
              </div>
            </div>

            <div className="p-5 bg-[#FFF7ED] border border-orange-300 rounded-xl space-y-2">
              <div className="text-xs font-bold text-[#9A3412]">
                Fórmula ganadora · Հաջողության բանաձև
              </div>
              <ClickTranslate
                es="Respuesta + porque + explicación + ejemplo"
                hy="Հենց այսպիսի ամբողջական պատասխաններ պետք է սովորել կազմել քննության համար՝ պատասխան + հիմնավորում + բացատրություն + օրինակ։"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
