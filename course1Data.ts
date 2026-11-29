export interface BilingualPair {
  es: string;
  hy: string;
}

export interface QAItem {
  id: string;
  qEs: string;
  qHy: string;
  aEs: string;
  aHy: string;
  noteEs?: string;
  noteHy?: string;
}

export interface ParagraphAnalysis {
  num: number;
  principalEs: string;
  principalHy: string;
  secundariaEs?: string;
  secundariaHy?: string;
  whyQEs?: string;
  whyQHy?: string;
  whyAEs?: string;
  whyAHy?: string;
}

export interface LiteraryFigureItem {
  num: number;
  nameEs: string;
  nameHy: string;
  defEs: string;
  defHy: string;
  exampleEs: string;
  exampleHy: string;
  extraNoteEs?: string;
  justEs: string;
  justHy: string;
}

export interface ExamQuestionPartVII {
  letter: string;
  points: string;
  qEs: string;
  qHy: string;
  whatToDoEs: string;
  whatToDoHy: string;
  howToStartEs?: string;
  howToStartHy?: string;
  subBlocks?: {
    titleEs: string;
    titleHy: string;
    quoteEs: string;
    quoteHy: string;
    subQs: { qEs: string; qHy: string; aEs: string; aHy: string }[];
    answerEs: string;
    answerHy: string;
  }[];
  answerEs?: string;
  answerHy?: string;
  errors?: { wrongEs: string; wrongHy: string; whyEs: string; whyHy: string }[];
  rememberEs?: string;
  rememberHy?: string;
  extraQuestions?: { qEs: string; qHy: string; aEs: string; aHy: string }[];
}

export interface ExamSentencePartVIII {
  num: number;
  sentenceEs: string;
  sentenceHy: string;
  figureEs: string;
  figureHy: string;
  justEs: string;
  justHy: string;
  altNoteEs?: string;
  altNoteHy?: string;
  normalOrderEs?: string;
}

export interface TrueFalseItem {
  num: number;
  es: string;
  hy: string;
  answer: boolean;
  justEs: string;
  justHy: string;
}

export interface FigureQuizItem {
  num: number;
  es: string;
  hy: string;
  options: BilingualPair[];
  correctIndex: number;
}

export interface FillBlankItem {
  num: number;
  beforeEs: string;
  afterEs: string;
  hy: string;
  accepted: string[];
  displayAnswerEs: string;
  displayAnswerHy: string;
}

export const COURSE1_INTRO = {
  titleEs: 'Preparación completa para el examen de Lengua Castellana — 1.º ESO',
  titleHy: 'Իսպաներենի քննության ամբողջական նախապատրաստում',
  descEs:
    'En esta lección aprenderemos no solo a responder correctamente a las preguntas del examen, sino también a analizar cualquier texto de forma autónoma, hacer un resumen, justificar las respuestas e identificar las figuras literarias.',
  descHy:
    'Այս դասի ընթացքում կսովորենք ոչ միայն ճիշտ պատասխանել քննության հարցերին, այլև հասկանալ, թե ինչպես ինքնուրույն վերլուծել ցանկացած տեքստ, կազմել ամփոփում, հիմնավորել պատասխանները և ճանաչել գեղարվեստական արտահայտչամիջոցները։',
};

export const SECTION1_SKILLS: BilingualPair[] = [
  { es: 'Resumir un texto', hy: 'Ամփոփել տեքստը' },
  { es: 'Identificar la idea principal', hy: 'Առանձնացնել հիմնական գաղափարը' },
  { es: 'Distinguir las ideas principales y secundarias', hy: 'Տարբերել հիմնական և երկրորդական մտքերը' },
  { es: 'Diferenciar la literatura culta y popular', hy: 'Տարբերել հեղինակային և ժողովրդական գրականությունը' },
  { es: 'Interpretar expresiones figuradas', hy: 'Բացատրել փոխաբերական արտահայտությունները' },
  { es: 'Reconocer las figuras literarias', hy: 'Ճանաչել գեղարվեստական արտահայտչամիջոցները' },
  { es: 'Identificar el género literario', hy: 'Որոշել գրական ժանրը' },
  { es: 'Reconocer el lenguaje literario', hy: 'Ճանաչել գեղարվեստական լեզուն' },
  { es: 'Justificar las respuestas', hy: 'Հիմնավորել պատասխանները' },
  { es: 'Buscar ejemplos en el texto', hy: 'Գտնել օրինակներ տեքստում' },
];

export const READING_TEXT_1 = {
  titleEs: 'Las verdaderas joyas de la familia',
  titleHy: 'Ընտանիքի իսկական գանձերը',
  noteEs:
    'He añadido un título y he subrayado dos expresiones del texto original para practicar las preguntas C y D del examen.',
  noteHy:
    'Ավելացրել եմ վերնագիր և ընդգծել բնօրինակ տեքստի երկու արտահայտություն՝ քննության C և D հարցերը վարժելու համար։',
  paragraphs: [
    {
      num: 1,
      es: 'Aquella tarde de noviembre, mientras la lluvia golpeaba suavemente los cristales, decidí subir al desván de la casa de mis abuelos. Siempre había sentido curiosidad por aquel lugar, donde el paso del tiempo parecía haberse detenido.',
      hy: 'Նոյեմբերյան այդ կեսօրին, երբ անձրևը մեղմորեն թակում էր պատուհանների ապակիներին, որոշեցի բարձրանալ տատիկիս և պապիկիս տան ձեղնահարկը։ Այդ վայրը միշտ հետաքրքրել էր ինձ, քանի որ այնտեղ ժամանակի ընթացքը կարծես կանգ էր առել։',
      highlight: '',
    },
    {
      num: 2,
      es: 'Entre muebles antiguos y cajas cubiertas de polvo, encontré un pequeño álbum de fotografías. Al abrirlo, descubrí imágenes de mi madre cuando era niña, de mis abuelos durante su juventud y de familiares cuyos nombres apenas conocía.',
      hy: 'Հին կահույքի և փոշով ծածկված արկղերի մեջ գտա լուսանկարների մի փոքրիկ ալբոմ։ Բացելով այն՝ տեսա մայրիկիս մանկության, տատիկիս ու պապիկիս երիտասարդության և այնպիսի հարազատների լուսանկարներ, որոնց անունները հազիվ էի ճանաչում։',
      highlight: '',
    },
    {
      num: 3,
      es: 'Mi abuela, al escuchar mis pasos, subió lentamente las escaleras. Cuando vio el álbum entre mis manos, sus ojos se llenaron de primavera. Se sentó a mi lado y comenzó a relatar acontecimientos que habían marcado su vida.',
      hy: 'Տատիկս, լսելով իմ քայլերը, դանդաղ բարձրացավ աստիճաններով։ Երբ նա տեսավ ալբոմն իմ ձեռքերում, նրա աչքերը լցվեցին գարնանով։ Նա նստեց կողքիս և սկսեց պատմել իր կյանքում հետք թողած իրադարձությունների մասին։',
      highlight: 'sus ojos se llenaron de primavera',
    },
    {
      num: 4,
      es: 'Me habló de los veranos que pasaba junto al mar, de las dificultades que había superado y de las amistades que conservaba a pesar de la distancia. Mientras la escuchaba, comprendí que detrás de cada fotografía se escondía una historia que merecía ser recordada.',
      hy: 'Նա պատմեց ծովի ափին անցկացրած ամառների, հաղթահարած դժվարությունների և այն ընկերությունների մասին, որոնք պահպանել էր՝ չնայած հեռավորությանը։ Լսելով նրան՝ հասկացա, որ յուրաքանչյուր լուսանկարի հետևում թաքնված էր մի պատմություն, որն արժանի էր հիշվելու։',
      highlight: '',
    },
    {
      num: 5,
      es: 'Hasta entonces, había creído que los tesoros eran objetos de extraordinario valor. Sin embargo, aquella tarde descubrí que los recuerdos eran las verdaderas joyas de nuestra familia.',
      hy: 'Մինչ այդ կարծում էի, որ գանձերը բացառիկ արժեք ունեցող իրեր են։ Սակայն այդ կեսօրին բացահայտեցի, որ հիշողություններն էին մեր ընտանիքի իսկական գանձերը։',
      highlight: 'los recuerdos eran las verdaderas joyas de nuestra familia',
    },
    {
      num: 6,
      es: 'Antes de bajar, prometí a mi abuela que escribiría todas aquellas historias para que las futuras generaciones pudieran conocerlas. Ella sonrió y me abrazó con ternura.',
      hy: 'Իջնելուց առաջ խոստացա տատիկիս, որ գրի կառնեմ բոլոր այդ պատմությունները, որպեսզի ապագա սերունդները կարողանան ծանոթանալ դրանց։ Նա ժպտաց և քնքշորեն գրկեց ինձ։',
      highlight: '',
    },
    {
      num: 7,
      es: 'Desde aquel día, cada vez que visito a mis abuelos, les pido que me cuenten alguna historia. He aprendido que escuchar a quienes nos precedieron es también una manera de comprender quiénes somos.',
      hy: 'Այդ օրվանից ամեն անգամ, երբ այցելում եմ տատիկիս և պապիկիս, խնդրում եմ նրանց որևէ պատմություն պատմել։ Ես սովորել եմ, որ մեզնից առաջ ապրած մարդկանց լսելը նաև միջոց է հասկանալու, թե ովքեր ենք մենք։',
      highlight: '',
    },
  ],
};

export const SECTION4_VOCABULARY: BilingualPair[] = [
  { es: 'El desván', hy: 'Ձեղնահարկ' },
  { es: 'Los cristales', hy: 'Պատուհանի ապակիներ' },
  { es: 'El paso del tiempo', hy: 'Ժամանակի ընթացքը' },
  { es: 'La curiosidad', hy: 'Հետաքրքրասիրություն' },
  { es: 'Apenas', hy: 'Հազիվ' },
  { es: 'Relatar', hy: 'Պատմել, նկարագրել' },
  { es: 'Los acontecimientos', hy: 'Իրադարձություններ' },
  { es: 'Marcar la vida', hy: 'Կյանքում հետք թողնել' },
  { es: 'Superar dificultades', hy: 'Հաղթահարել դժվարությունները' },
  { es: 'Conservar', hy: 'Պահպանել' },
  { es: 'A pesar de', hy: 'Չնայած' },
  { es: 'Merecer', hy: 'Արժանի լինել' },
  { es: 'Los tesoros', hy: 'Գանձեր' },
  { es: 'Las joyas', hy: 'Թանկարժեք զարդեր' },
  { es: 'Los recuerdos', hy: 'Հիշողություններ' },
  { es: 'Las futuras generaciones', hy: 'Ապագա սերունդներ' },
  { es: 'La ternura', hy: 'Քնքշություն' },
  { es: 'Preceder', hy: 'Նախորդել' },
  { es: 'Transmitir', hy: 'Փոխանցել' },
  { es: 'La identidad', hy: 'Ինքնություն' },
];

export const SECTION5_SUMMARY_CONCEPTS = {
  defEs:
    'Un resumen es una versión breve de un texto que recoge sus ideas principales sin modificar su significado. Debe estar escrito con nuestras propias palabras y no debe contener opiniones personales ni detalles innecesarios.',
  defHy:
    'Ամփոփումը տեքստի համառոտ տարբերակն է, որը ներկայացնում է հիմնական մտքերը՝ առանց իմաստը փոխելու։ Այն պետք է գրված լինի սեփական բառերով և չպարունակի անձնական կարծիք կամ ավելորդ մանրամասներ։',
  comparison: [
    {
      conceptEs: 'Tema',
      conceptHy: 'Թեմա',
      exampleEs: 'Los recuerdos familiares.',
      exampleHy: 'Ընտանեկան հիշողությունները։',
    },
    {
      conceptEs: 'Idea principal',
      conceptHy: 'Հիմնական գաղափար',
      exampleEs: 'Los recuerdos familiares nos ayudan a comprender nuestra identidad.',
      exampleHy: 'Ընտանեկան հիշողություններն օգնում են հասկանալ մեր ինքնությունը։',
    },
    {
      conceptEs: 'Resumen',
      conceptHy: 'Ամփոփում',
      exampleEs: 'El protagonista encuentra un álbum, escucha las historias de su abuela y descubre el valor de los recuerdos.',
      exampleHy: 'Գլխավոր հերոսը գտնում է ալբոմ, լսում տատիկի պատմությունները և բացահայտում հիշողությունների արժեքը։',
    },
  ],
};

export const SECTION6_SUMMARY_STEPS = [
  {
    num: 1,
    titleEs: 'Leer todo el texto',
    titleHy: 'Կարդալ ամբողջ տեքստը',
    descEs: 'Primero debemos comprender de qué trata la historia.',
    descHy: 'Սկզբում պետք է հասկանալ, թե ինչի մասին է պատմությունը։',
  },
  {
    num: 2,
    titleEs: 'Identificar al protagonista',
    titleHy: 'Որոշել գլխավոր հերոսին',
    descEs: 'Debemos identificar quién realiza las acciones principales.',
    descHy: 'Պետք է հասկանալ, թե ով է կատարում հիմնական գործողությունները։',
  },
  {
    num: 3,
    titleEs: 'Subrayar las ideas principales',
    titleHy: 'Ընդգծել հիմնական մտքերը',
    descEs: 'Buscamos la información más importante de cada párrafo.',
    descHy: 'Յուրաքանչյուր պարբերությունից առանձնացնում ենք ամենակարևոր տեղեկությունը։',
  },
  {
    num: 4,
    titleEs: 'Eliminar los detalles secundarios',
    titleHy: 'Հեռացնել երկրորդական մանրամասները',
    descEs: 'Eliminamos las descripciones que no son necesarias para entender la historia.',
    descHy: 'Հեռացնում ենք այն նկարագրությունները, որոնք անհրաժեշտ չեն պատմությունը հասկանալու համար։',
  },
  {
    num: 5,
    titleEs: 'Ordenar las ideas',
    titleHy: 'Դասավորել մտքերը',
    descEs: 'Presentamos los acontecimientos en un orden lógico.',
    descHy: 'Ներկայացնում ենք իրադարձությունները տրամաբանական հերթականությամբ։',
  },
  {
    num: 6,
    titleEs: 'Redactar con nuestras propias palabras',
    titleHy: 'Գրել սեփական բառերով',
    descEs: 'Unimos las ideas utilizando conectores.',
    descHy: 'Միացնում ենք մտքերը կապակցող բառերի օգնությամբ։',
  },
  {
    num: 7,
    titleEs: 'Revisar el resumen',
    titleHy: 'Ստուգել ամփոփումը',
    descEs: 'Comprobamos la ortografía, la gramática y que no falten ideas importantes.',
    descHy: 'Ստուգում ենք ուղղագրությունը, քերականությունը և կարևոր մտքերի առկայությունը։',
  },
];

export const SECTION7_COMPREHENSION_QA: QAItem[] = [
  {
    id: 's7-1',
    qEs: '1. ¿Quién es el protagonista del texto?',
    qHy: 'Ո՞վ է տեքստի գլխավոր հերոսը։',
    aEs: 'Una persona que visita a sus abuelos. Su nombre no aparece en el texto.',
    aHy: 'Մի մարդ, որն այցելում է իր տատիկին և պապիկին։ Նրա անունը տեքստում նշված չէ։',
  },
  {
    id: 's7-2',
    qEs: '2. ¿Dónde ocurren los acontecimientos?',
    qHy: 'Որտե՞ղ են տեղի ունենում իրադարձությունները։',
    aEs: 'En la casa de los abuelos, principalmente en el desván.',
    aHy: 'Տատիկի և պապիկի տանը, հիմնականում ձեղնահարկում։',
  },
  {
    id: 's7-3',
    qEs: '3. ¿Cuándo comienza la historia?',
    qHy: 'Ե՞րբ է սկսվում պատմությունը։',
    aEs: 'Una tarde lluviosa de noviembre.',
    aHy: 'Նոյեմբերյան անձրևոտ մի կեսօրին։',
  },
  {
    id: 's7-4',
    qEs: '4. ¿Qué encuentra el protagonista?',
    qHy: 'Ի՞նչ է գտնում գլխավոր հերոսը։',
    aEs: 'Un álbum de fotografías familiares.',
    aHy: 'Ընտանեկան լուսանկարների ալբոմ։',
  },
  {
    id: 's7-5',
    qEs: '5. ¿Cómo reacciona la abuela?',
    qHy: 'Ինչպե՞ս է արձագանքում տատիկը։',
    aEs: 'Se emociona y empieza a contar historias de su pasado.',
    aHy: 'Նա հուզվում է և սկսում պատմել իր անցյալի մասին։',
  },
  {
    id: 's7-6',
    qEs: '6. ¿Qué comprende el protagonista al escuchar a su abuela?',
    qHy: 'Ի՞նչ է հասկանում գլխավոր հերոսը՝ լսելով տատիկին։',
    aEs: 'Comprende que cada fotografía guarda una historia importante.',
    aHy: 'Նա հասկանում է, որ յուրաքանչյուր լուսանկար իր մեջ կարևոր պատմություն է պահում։',
  },
  {
    id: 's7-7',
    qEs: '7. ¿Qué descubre sobre los recuerdos?',
    qHy: 'Ի՞նչ է բացահայտում հիշողությունների մասին։',
    aEs: 'Descubre que los recuerdos son más valiosos que los objetos materiales.',
    aHy: 'Նա բացահայտում է, որ հիշողություններն ավելի արժեքավոր են, քան նյութական իրերը։',
  },
  {
    id: 's7-8',
    qEs: '8. ¿Qué le promete a su abuela?',
    qHy: 'Ի՞նչ է խոստանում տատիկին։',
    aEs: 'Le promete escribir las historias familiares.',
    aHy: 'Խոստանում է գրի առնել ընտանեկան պատմությունները։',
  },
  {
    id: 's7-9',
    qEs: '9. ¿Para qué quiere escribirlas?',
    qHy: 'Ի՞նչ նպատակով է ցանկանում դրանք գրի առնել։',
    aEs: 'Para que las futuras generaciones puedan conocerlas.',
    aHy: 'Որպեսզի ապագա սերունդները կարողանան ծանոթանալ դրանց։',
  },
  {
    id: 's7-10',
    qEs: '10. ¿Cuál es la enseñanza final del texto?',
    qHy: 'Ո՞րն է տեքստի գլխավոր դասը։',
    aEs: 'Conocer el pasado de nuestra familia nos ayuda a comprender quiénes somos.',
    aHy: 'Մեր ընտանիքի անցյալը ճանաչելն օգնում է հասկանալ, թե ովքեր ենք մենք։',
  },
];

export const SECTION8_PARAGRAPH_ANALYSES: ParagraphAnalysis[] = [
  {
    num: 1,
    principalEs: 'El protagonista sube al desván de la casa de sus abuelos.',
    principalHy: 'Գլխավոր հերոսը բարձրանում է տատիկի և պապիկի տան ձեղնահարկ։',
    secundariaEs: 'La lluvia, los cristales, el mes de noviembre y la descripción del lugar.',
    secundariaHy: 'Անձրևը, պատուհանների ապակիները, նոյեմբեր ամիսը և վայրի նկարագրությունը։',
    whyQEs: '¿Por qué eliminamos esos detalles?',
    whyQHy: 'Ինչո՞ւ ենք հեռացնում այդ մանրամասները։',
    whyAEs: 'Porque describen el ambiente, pero no son imprescindibles para comprender la acción principal.',
    whyAHy: 'Քանի որ դրանք նկարագրում են միջավայրը, բայց պարտադիր չեն հիմնական գործողությունը հասկանալու համար։',
  },
  {
    num: 2,
    principalEs: 'Encuentra un álbum de fotografías familiares.',
    principalHy: 'Նա գտնում է ընտանեկան լուսանկարների ալբոմ։',
    secundariaEs: 'Los muebles antiguos, las cajas cubiertas de polvo y la descripción individual de las fotografías.',
    secundariaHy: 'Հին կահույքը, փոշոտ արկղերը և յուրաքանչյուր լուսանկարի նկարագրությունը։',
    whyQEs: '¿Por qué?',
    whyQHy: 'Ինչո՞ւ։',
    whyAEs: 'Porque lo más importante es el descubrimiento del álbum.',
    whyAHy: 'Քանի որ ամենակարևոր իրադարձությունը ալբոմի հայտնաբերումն է։',
  },
  {
    num: 3,
    principalEs: 'La abuela se emociona y comienza a contar historias de su vida.',
    principalHy: 'Տատիկը հուզվում է և սկսում պատմել իր կյանքի մասին։',
    secundariaEs: 'La abuela escucha los pasos, sube lentamente las escaleras y se sienta junto al protagonista.',
    secundariaHy: 'Տատիկը լսում է քայլերը, դանդաղ բարձրանում աստիճաններով և նստում հերոսի կողքին։',
    whyQEs: '¿Por qué?',
    whyQHy: 'Ինչո՞ւ։',
    whyAEs: 'Porque lo esencial es la conversación que comienza entre ambos.',
    whyAHy: 'Քանի որ հիմնականը նրանց միջև սկսվող զրույցն է։',
  },
  {
    num: 4,
    principalEs: 'El protagonista comprende que las fotografías guardan historias importantes.',
    principalHy: 'Գլխավոր հերոսը հասկանում է, որ լուսանկարները կարևոր պատմություններ են պահում։',
    secundariaEs: 'Los veranos junto al mar, las dificultades y las amistades concretas de la abuela.',
    secundariaHy: 'Ծովափին անցկացրած ամառները, դժվարությունները և տատիկի ընկերությունների մանրամասները։',
    whyQEs: '¿Por qué?',
    whyQHy: 'Ինչո՞ւ։',
    whyAEs: 'Porque podemos reunir todos esos detalles en una sola idea: las experiencias de la abuela.',
    whyAHy: 'Քանի որ կարող ենք բոլոր այդ մանրամասները միավորել մեկ մտքի մեջ՝ տատիկի կյանքի փորձառությունները։',
  },
  {
    num: 5,
    principalEs: 'El protagonista descubre el verdadero valor de los recuerdos familiares.',
    principalHy: 'Գլխավոր հերոսը բացահայտում է ընտանեկան հիշողությունների իրական արժեքը։',
    whyQEs: '¿Es importante para el resumen?',
    whyQHy: 'Կարևո՞ր է ամփոփման համար։',
    whyAEs: 'Sí, porque expresa una de las ideas fundamentales del texto.',
    whyAHy: 'Այո՛, քանի որ արտահայտում է տեքստի հիմնական գաղափարներից մեկը։',
  },
  {
    num: 6,
    principalEs: 'Promete escribir las historias familiares para las futuras generaciones.',
    principalHy: 'Նա խոստանում է գրի առնել ընտանեկան պատմությունները՝ ապագա սերունդների համար։',
    secundariaEs: 'La abuela sonríe y lo abraza.',
    secundariaHy: 'Տատիկը ժպտում է և գրկում նրան։',
  },
  {
    num: 7,
    principalEs: 'Aprende que conocer la historia familiar ayuda a comprender la propia identidad.',
    principalHy: 'Նա սովորում է, որ ընտանիքի պատմությունը ճանաչելն օգնում է հասկանալ սեփական ինքնությունը։',
    whyQEs: '¿Por qué debemos conservar esta idea?',
    whyQHy: 'Ինչո՞ւ պետք է պահպանենք այս միտքը։',
    whyAEs: 'Porque es la enseñanza final de la historia.',
    whyAHy: 'Քանի որ սա պատմության վերջնական դասն է։',
  },
];

export const SECTION9_STARTERS: BilingualPair[] = [
  { es: 'El texto trata de…', hy: 'Տեքստը պատմում է…' },
  { es: 'El texto narra la historia de…', hy: 'Տեքստը ներկայացնում է մի պատմություն…' },
  { es: 'La historia cuenta cómo…', hy: 'Պատմությունը ներկայացնում է, թե ինչպես…' },
  { es: 'El protagonista descubre que…', hy: 'Գլխավոր հերոսը բացահայտում է, որ…' },
  { es: 'Al principio de la historia…', hy: 'Պատմության սկզբում…' },
  { es: 'Después de encontrar…', hy: 'Գտնելուց հետո…' },
  { es: 'A lo largo de la historia…', hy: 'Պատմության ընթացքում…' },
  { es: 'Finalmente, comprende que…', hy: 'Վերջում հասկանում է, որ…' },
  { es: 'Al final, el protagonista decide…', hy: 'Վերջում գլխավոր հերոսը որոշում է…' },
];

export const SECTION10_STRUCTURE = [
  {
    partEs: 'Introducción',
    partHy: 'Սկիզբ',
    qEs: '¿Quién? ¿Qué sucede al principio?',
    qHy: 'Ո՞վ։ Ի՞նչ է տեղի ունենում սկզբում։',
    exEs: 'El protagonista encuentra un álbum de fotografías familiares.',
    exHy: 'Գլխավոր հերոսը գտնում է ընտանեկան լուսանկարների ալբոմ։',
  },
  {
    partEs: 'Desarrollo',
    partHy: 'Զարգացում',
    qEs: '¿Qué sucede después? ¿Qué descubre?',
    qHy: 'Ի՞նչ է տեղի ունենում հետո։ Ի՞նչ է բացահայտում։',
    exEs: 'Su abuela le cuenta historias y le ayuda a comprender el valor de los recuerdos.',
    exHy: 'Տատիկը նրան պատմում է պատմություններ և օգնում հասկանալ հիշողությունների արժեքը։',
  },
  {
    partEs: 'Final',
    partHy: 'Ավարտ',
    qEs: '¿Cómo termina? ¿Qué aprende?',
    qHy: 'Ինչպե՞ս է ավարտվում։ Ի՞նչ է սովորում։',
    exEs: 'Decide conservar las historias familiares para las futuras generaciones.',
    exHy: 'Որոշում է պահպանել ընտանեկան պատմությունները ապագա սերունդների համար։',
  },
];

export const SECTION11_PERSON_CONVERSION = [
  { origEs: 'Yo decidí.', origHy: 'Ես որոշեցի։', sumEs: 'Decidió.', sumHy: 'Նա որոշեց։' },
  { origEs: 'Encontré.', origHy: 'Ես գտա։', sumEs: 'Encontró.', sumHy: 'Նա գտավ։' },
  { origEs: 'Descubrí.', origHy: 'Ես բացահայտեցի։', sumEs: 'Descubrió.', sumHy: 'Նա բացահայտեց։' },
  { origEs: 'Comprendí.', origHy: 'Ես հասկացա։', sumEs: 'Comprendió.', sumHy: 'Նա հասկացավ։' },
  { origEs: 'Mi abuela.', origHy: 'Իմ տատիկը։', sumEs: 'Su abuela.', sumHy: 'Նրա տատիկը։' },
  { origEs: 'Mis abuelos.', origHy: 'Իմ տատիկն ու պապիկը։', sumEs: 'Sus abuelos.', sumHy: 'Նրա տատիկն ու պապիկը։' },
  { origEs: 'Me contó.', origHy: 'Ինձ պատմեց։', sumEs: 'Le contó.', sumHy: 'Նրան պատմեց։' },
  { origEs: 'Le prometí.', origHy: 'Նրան խոստացա։', sumEs: 'Le prometió.', sumHy: 'Նրան խոստացավ։' },
  { origEs: 'Nuestra familia.', origHy: 'Մեր ընտանիքը։', sumEs: 'Su familia.', sumHy: 'Նրա ընտանիքը։' },
  { origEs: 'He aprendido.', origHy: 'Ես սովորել եմ։', sumEs: 'Ha aprendido.', sumHy: 'Նա սովորել է։' },
];

export const SECTION12_SUMMARY_MODELS = [
  {
    titleEs: 'Modelo 1. Resumen sencillo',
    titleHy: 'Պարզ ամփոփում',
    recommended: false,
    es: 'El protagonista encuentra un álbum de fotografías en casa de sus abuelos. Su abuela le cuenta historias de su vida y le enseña el valor de los recuerdos familiares.',
    hy: 'Գլխավոր հերոսը տատիկի և պապիկի տանը գտնում է լուսանկարների ալբոմ։ Տատիկը նրան պատմում է իր կյանքի մասին և սովորեցնում ընտանեկան հիշողությունների արժեքը։',
  },
  {
    titleEs: 'Modelo 2. Resumen adecuado para el examen',
    titleHy: 'Քննության համար համապատասխան ամփոփում',
    recommended: true,
    es: 'El texto narra la historia de una persona que encuentra un álbum de fotografías familiares en casa de sus abuelos. Al escuchar las historias de su abuela, comprende la importancia de los recuerdos y del pasado familiar. Finalmente, decide escribir estas historias para transmitirlas a las futuras generaciones.',
    hy: 'Տեքստը պատմում է մի մարդու մասին, որը տատիկի և պապիկի տանը գտնում է ընտանեկան լուսանկարների ալբոմ։ Լսելով տատիկի պատմությունները՝ նա հասկանում է հիշողությունների և ընտանիքի անցյալի կարևորությունը։ Վերջում որոշում է գրի առնել այդ պատմությունները՝ ապագա սերունդներին փոխանցելու համար։',
  },
  {
    titleEs: 'Modelo 3. Resumen más desarrollado',
    titleHy: 'Ավելի ծավալուն ամփոփում',
    recommended: false,
    es: 'El protagonista encuentra un antiguo álbum de fotografías en el desván de la casa de sus abuelos. Al verlo, su abuela se emociona y comienza a compartir recuerdos de su juventud y de las experiencias que han marcado su vida. Gracias a esta conversación, el protagonista descubre que los recuerdos familiares son más valiosos que los objetos materiales. Por eso, promete conservar las historias por escrito y comprende que conocer el pasado de su familia le ayuda a entender su propia identidad.',
    hy: 'Գլխավոր հերոսը տատիկի և պապիկի տան ձեղնահարկում գտնում է լուսանկարների հին ալբոմ։ Տեսնելով այն՝ տատիկը հուզվում է և սկսում պատմել իր երիտասարդության և իր կյանքում հետք թողած փորձառությունների մասին։ Այդ զրույցի շնորհիվ գլխավոր հերոսը բացահայտում է, որ ընտանեկան հիշողություններն ավելի արժեքավոր են, քան նյութական իրերը։ Այդ պատճառով խոստանում է գրի առնել պատմությունները և հասկանում է, որ ընտանիքի անցյալը ճանաչելն օգնում է հասկանալ սեփական ինքնությունը։',
  },
];

export const PART3_LITERATURA = {
  culta: {
    defEs: 'La literatura culta está formada por obras creadas por autores, generalmente conocidos, que emplean un lenguaje trabajado y recursos literarios. Se transmite principalmente de forma escrita.',
    defHy: 'Հեղինակային գրականությունը ներառում է ստեղծագործություններ, որոնք գրվել են հիմնականում հայտնի հեղինակների կողմից՝ մշակված լեզվի և գեղարվեստական միջոցների կիրառմամբ։ Այն հիմնականում փոխանցվում է գրավոր ձևով։',
    features: [
      { es: 'Autor generalmente conocido.', hy: 'Հիմնականում հայտնի հեղինակ։' },
      { es: 'Lenguaje elaborado.', hy: 'Մշակված լեզու։' },
      { es: 'Transmisión principalmente escrita.', hy: 'Հիմնականում գրավոր փոխանցում։' },
      { es: 'Uso de figuras literarias.', hy: 'Գեղարվեստական արտահայտչամիջոցների կիրառում։' },
      { es: 'Estilo personal del autor.', hy: 'Հեղինակի անհատական ոճ։' },
    ],
    examplesEs: 'Novelas, cuentos de autor, obras teatrales y poemas de autor.',
    examplesHy: 'Վեպեր, հեղինակային պատմվածքներ, թատերական ստեղծագործություններ և բանաստեղծություններ։',
  },
  popular: {
    defEs: 'La literatura popular está formada por composiciones que pertenecen a la tradición de un pueblo y que suelen transmitirse oralmente de generación en generación.',
    defHy: 'Ժողովրդական գրականությունը ներառում է ստեղծագործություններ, որոնք պատկանում են ժողովրդի ավանդույթներին և սովորաբար բանավոր կերպով փոխանցվում են սերնդից սերունդ։',
    features: [
      { es: 'Autor frecuentemente anónimo.', hy: 'Հեղինակը հաճախ անհայտ է։' },
      { es: 'Lenguaje generalmente sencillo.', hy: 'Հիմնականում պարզ լեզու։' },
      { es: 'Transmisión tradicionalmente oral.', hy: 'Ավանդաբար բանավոր փոխանցում։' },
      { es: 'Existencia de diferentes versiones.', hy: 'Տարբեր տարբերակների առկայություն։' },
      { es: 'Forma parte de la tradición cultural.', hy: 'Մշակութային ավանդույթի մաս է։' },
    ],
    examplesEs: 'Refranes, leyendas populares, cuentos tradicionales, canciones populares y adivinanzas.',
    examplesHy: 'Առածներ, ժողովրդական լեգենդներ, ավանդական հեքիաթներ, ժողովրդական երգեր և հանելուկներ։',
  },
  differences: [
    {
      cultaEs: 'Autor generalmente conocido',
      cultaHy: 'Հեղինակը հիմնականում հայտնի է',
      popEs: 'Autor frecuentemente anónimo',
      popHy: 'Հեղինակը հաճախ անհայտ է',
    },
    {
      cultaEs: 'Transmisión principalmente escrita',
      cultaHy: 'Հիմնականում գրավոր փոխանցում',
      popEs: 'Transmisión tradicionalmente oral',
      popHy: 'Ավանդաբար բանավոր փոխանցում',
    },
    {
      cultaEs: 'Lenguaje elaborado',
      cultaHy: 'Մշակված լեզու',
      popEs: 'Lenguaje generalmente sencillo',
      popHy: 'Հիմնականում պարզ լեզու',
    },
    {
      cultaEs: 'Creación individual',
      cultaHy: 'Անհատական ստեղծագործություն',
      popEs: 'Tradición colectiva',
      popHy: 'Հավաքական ավանդույթ',
    },
  ],
  noteEs: 'Estas características son criterios generales, no reglas absolutas. La literatura popular también puede contener metáforas y otros recursos literarios.',
  noteHy: 'Այս առանձնահատկությունները ընդհանուր չափանիշներ են, ոչ թե բացարձակ կանոններ։ Ժողովրդական գրականությունը նույնպես կարող է պարունակել փոխաբերություններ և այլ գեղարվեստական միջոցներ։',
  examplesQA: [
    {
      id: 'p3-ex1',
      quoteEs: '«Más vale tarde que nunca».',
      quoteHy: 'Լավ է ուշ, քան երբեք։',
      qEs: '¿A qué tipo de literatura pertenece?',
      qHy: 'Ո՞ր գրականության տեսակին է պատկանում։',
      aEs: 'Pertenece a la literatura popular porque es un refrán tradicional que se transmite de generación en generación.',
      aHy: 'Պատկանում է ժողովրդական գրականությանը, քանի որ ավանդական առած է, որը փոխանցվում է սերնդից սերունդ։',
    },
    {
      id: 'p3-ex2',
      quoteEs: '«Los recuerdos eran las verdaderas joyas de nuestra familia».',
      quoteHy: 'Հիշողությունները մեր ընտանիքի իսկական գանձերն էին։',
      qEs: '¿A qué tipo de lenguaje y literatura se acerca este ejemplo?',
      qHy: 'Ո՞ր լեզվին և գրականությանն է բնորոշ այս օրինակը։',
      aEs: 'Es un ejemplo de lenguaje elaborado y figurado, característico de muchas obras de la literatura culta.',
      aHy: 'Սա մշակված և փոխաբերական լեզվի օրինակ է, որը բնորոշ է հեղինակային գրականության բազմաթիվ ստեղծագործությունների։',
    },
  ],
};

export const PART4_GENRES = {
  cards: [
    {
      titleEs: 'Género narrativo',
      titleHy: 'Պատմողական ժանր',
      descEs: 'Cuenta acontecimientos reales o ficticios protagonizados por personajes. Tiene un narrador.',
      descHy: 'Պատմում է իրական կամ հորինված իրադարձություններ, որոնց մասնակցում են հերոսներ։ Ունի պատմող։',
      examplesEs: 'Ejemplos: novela, cuento, leyenda.',
      examplesHy: 'Օրինակներ՝ վեպ, պատմվածք, լեգենդ։',
      image: '/src/assets/images/genre_narrative_editorial_1795963245537.jpg',
    },
    {
      titleEs: 'Género lírico',
      titleHy: 'Քնարական ժանր',
      descEs: 'Expresa principalmente sentimientos, emociones y pensamientos.',
      descHy: 'Հիմնականում արտահայտում է զգացմունքներ, հույզեր և մտքեր։',
      examplesEs: 'Ejemplos: poema, oda, elegía.',
      examplesHy: 'Օրինակներ՝ բանաստեղծություն, ներբող, եղերերգ։',
      image: '/src/assets/images/genre_lyric_editorial_1795963248108.jpg',
    },
    {
      titleEs: 'Género dramático',
      titleHy: 'Թատերական ժանր',
      descEs: 'Presenta una historia mediante las intervenciones de los personajes y está destinado normalmente a la representación teatral.',
      descHy: 'Պատմությունը ներկայացնում է հերոսների խոսքի միջոցով և սովորաբար նախատեսված է բեմադրության համար։',
      examplesEs: 'Ejemplos: comedia, tragedia, drama.',
      examplesHy: 'Օրինակներ՝ կատակերգություն, ողբերգություն, դրամա։',
      image: '/src/assets/images/genre_dramatic_editorial_1795963247488.jpg',
    },
  ],
  narrativeElements: [
    { elemEs: 'Narrador', expEs: 'Quien cuenta la historia', hy: 'Պատմողը' },
    { elemEs: 'Personajes', expEs: 'Quienes participan en la historia', hy: 'Հերոսները' },
    { elemEs: 'Acción', expEs: 'Los acontecimientos', hy: 'Գործողությունները' },
    { elemEs: 'Espacio', expEs: 'Lugar donde ocurren los hechos', hy: 'Դեպքերի վայրը' },
    { elemEs: 'Tiempo', expEs: 'Momento en que ocurren', hy: 'Դեպքերի ժամանակը' },
  ],
  textAnalysisQA: [
    { id: 's17-1', qEs: '¿Quién es el narrador?', qHy: 'Ո՞վ է պատմողը։', aEs: 'El protagonista.', aHy: 'Գլխավոր հերոսը։' },
    { id: 's17-2', qEs: '¿En qué persona narra?', qHy: 'Ո՞ր դեմքով է պատմում։', aEs: 'En primera persona.', aHy: 'Առաջին դեմքով։' },
    { id: 's17-3', qEs: '¿Quiénes son los personajes principales?', qHy: 'Ովքե՞ր են գլխավոր հերոսները։', aEs: 'El protagonista y su abuela.', aHy: 'Գլխավոր հերոսը և նրա տատիկը։' },
    { id: 's17-4', qEs: '¿Cuál es el espacio?', qHy: 'Ո՞րն է դեպքերի վայրը։', aEs: 'La casa de los abuelos.', aHy: 'Տատիկի և պապիկի տունը։' },
    { id: 's17-5', qEs: '¿Cuál es el tiempo?', qHy: 'Ո՞րն է դեպքերի ժամանակը։', aEs: 'Una tarde de noviembre.', aHy: 'Նոյեմբերյան մի կեսօր։' },
    { id: 's17-6', qEs: '¿Cuál es la acción principal?', qHy: 'Ո՞րն է հիմնական գործողությունը։', aEs: 'El descubrimiento del álbum y de la importancia de los recuerdos.', aHy: 'Ալբոմի և հիշողությունների կարևորության բացահայտումը։' },
  ],
  narrators: [
    {
      titleEs: 'Narrador protagonista',
      titleHy: 'Գլխավոր հերոս-պատմող',
      descEs: 'Cuenta su propia historia en primera persona.',
      descHy: 'Պատմում է իր սեփական պատմությունը առաջին դեմքով։',
      exEs: '«Encontré un pequeño álbum de fotografías».',
      exHy: '«Գտա լուսանկարների մի փոքրիկ ալբոմ»։',
    },
    {
      titleEs: 'Narrador testigo',
      titleHy: 'Ականատես պատմող',
      descEs: 'Cuenta acontecimientos que ha presenciado, pero no es el protagonista principal.',
      descHy: 'Պատմում է իրադարձությունների մասին, որոնց ականատեսն է եղել, բայց ինքը գլխավոր հերոսը չէ։',
      exEs: '«Vi cómo mi amigo abrió la puerta».',
      exHy: '«Տեսա, թե ինչպես ընկերս բացեց դուռը»։',
    },
    {
      titleEs: 'Narrador omnisciente',
      titleHy: 'Ամենագետ պատմող',
      descEs: 'Narra en tercera persona y conoce los pensamientos y sentimientos de los personajes.',
      descHy: 'Պատմում է երրորդ դեմքով և գիտի հերոսների մտքերն ու զգացմունքները։',
      exEs: '«Clara sonrió, pero en su interior sentía miedo».',
      exHy: '«Կլարան ժպտաց, բայց ներքուստ վախ էր զգում»։',
    },
  ],
  narratorQA: {
    id: 's18-q',
    qEs: '¿Qué tipo de narrador tiene nuestro texto? ¿Qué palabras lo demuestran?',
    qHy: 'Ի՞նչ տեսակի պատմող ունի մեր տեքստը։ Ո՞ր բառերն են դա ապացուցում։',
    aEs: 'Tiene un narrador protagonista porque cuenta sus propias experiencias en primera persona. Podemos observarlo en los verbos «decidí», «encontré», «comprendí» y «prometí».',
    aHy: 'Տեքստն ունի գլխավոր հերոս-պատմող, քանի որ նա պատմում է իր սեփական փորձառությունների մասին առաջին դեմքով։ Դա երևում է «որոշեցի», «գտա», «հասկացա» և «խոստացա» բայերից։',
  },
};

export const PART5_LANGUAGE = {
  defEs: 'El lenguaje literario utiliza las palabras de una manera expresiva y creativa para transmitir emociones, crear imágenes y producir un efecto estético en el lector.',
  defHy: 'Գեղարվեստական լեզուն բառերն օգտագործում է արտահայտիչ և ստեղծագործական ձևով՝ զգացմունքներ փոխանցելու, պատկերներ ստեղծելու և ընթերցողի վրա գեղագիտական ազդեցություն գործելու համար։',
  comparisons: [
    { cotEs: 'La abuela estaba feliz.', cotHy: 'Տատիկը երջանիկ էր։', litEs: 'Sus ojos se llenaron de primavera.', litHy: 'Նրա աչքերը լցվեցին գարնանով։' },
    { cotEs: 'Los recuerdos son importantes.', cotHy: 'Հիշողությունները կարևոր են։', litEs: 'Los recuerdos son las joyas de la familia.', litHy: 'Հիշողություններն ընտանիքի գանձերն են։' },
    { cotEs: 'Hacía mucho frío.', cotHy: 'Շատ ցուրտ էր։', litEs: 'El frío mordía mis manos.', litHy: 'Ցուրտը կծում էր ձեռքերս։' },
    { cotEs: 'Era muy tarde.', cotHy: 'Շատ ուշ էր։', litEs: 'La noche abrazaba la ciudad.', litHy: 'Գիշերը գրկում էր քաղաքը։' },
    { cotEs: 'Estaba muy triste.', cotHy: 'Նա շատ տխուր էր։', litEs: 'Un mar de tristeza invadió su corazón.', litHy: 'Տխրության ծովը պատեց նրա սիրտը։' },
  ],
  literal: {
    defEs: 'Las palabras se utilizan con su significado habitual.',
    defHy: 'Բառերն օգտագործվում են իրենց սովորական, ուղղակի իմաստով։',
    exEs: '«La niña tiene las manos frías».',
    exHy: 'Աղջկա ձեռքերը սառն են։',
  },
  figurado: {
    defEs: 'Las palabras adquieren un significado diferente para expresar una idea o emoción.',
    defHy: 'Բառերը ձեռք են բերում այլ իմաստ՝ գաղափար կամ զգացմունք արտահայտելու համար։',
    exEs: '«Tiene un corazón de hielo».',
    exHy: 'Նա սառցե սիրտ ունի։',
    meaningEs: 'Significa que es una persona insensible.',
    meaningHy: 'Նշանակում է, որ նա անզգա մարդ է։',
  },
  explainStructures: [
    { es: 'Esta expresión significa que…', hy: 'Այս արտահայտությունը նշանակում է, որ…' },
    { es: 'El autor quiere expresar que…', hy: 'Հեղինակը ցանկանում է արտահայտել, որ…' },
    { es: 'Con esta expresión se transmite…', hy: 'Այս արտահայտությամբ փոխանցվում է…' },
    { es: 'No tiene un sentido literal.', hy: 'Այն ուղիղ իմաստ չունի։' },
    { es: 'Se utiliza en sentido figurado.', hy: 'Այն օգտագործվում է փոխաբերական իմաստով։' },
    { es: 'Hace referencia a…', hy: 'Այն վերաբերում է…' },
    { es: 'Representa…', hy: 'Այն խորհրդանշում է…' },
  ],
};

export const SECTION21_FIGURES: LiteraryFigureItem[] = [
  {
    num: 1,
    nameEs: 'Metáfora',
    nameHy: 'Փոխաբերություն',
    defEs: 'Consiste en identificar una realidad con otra por una relación de semejanza, sin utilizar un nexo comparativo explícito.',
    defHy: 'Մի երևույթը կամ առարկան ներկայացվում է մեկ այլ երևույթի միջոցով՝ նրանց նմանության հիման վրա, առանց համեմատական կապակցիչի։',
    exampleEs: 'Tus ojos son dos estrellas.',
    exampleHy: 'Քո աչքերը երկու աստղեր են։',
    justEs: 'Se identifican los ojos con las estrellas por su brillo.',
    justHy: 'Աչքերը նույնացվում են աստղերի հետ՝ նրանց փայլի պատճառով։',
  },
  {
    num: 2,
    nameEs: 'Comparación o símil',
    nameHy: 'Համեմատություն',
    defEs: 'Compara dos realidades mediante palabras como «como», «parece» o «igual que».',
    defHy: 'Երկու երևույթներ համեմատվում են «ինչպես», «նման», «կարծես» բառերի միջոցով։',
    exampleEs: 'Tus ojos brillan como las estrellas.',
    exampleHy: 'Քո աչքերը փայլում են աստղերի պես։',
    justEs: 'Se comparan los ojos con las estrellas mediante la palabra «como».',
    justHy: 'Աչքերը համեմատվում են աստղերի հետ «como» բառի միջոցով։',
  },
  {
    num: 3,
    nameEs: 'Personificación',
    nameHy: 'Անձնավորում',
    defEs: 'Consiste en atribuir características o acciones humanas a animales, objetos o fenómenos naturales.',
    defHy: 'Կենդանիներին, առարկաներին կամ բնության երևույթներին վերագրվում են մարդկային հատկանիշներ կամ գործողություններ։',
    exampleEs: 'El viento susurraba entre los árboles.',
    exampleHy: 'Քամին շշնջում էր ծառերի միջև։',
    justEs: 'Se atribuye al viento una acción humana: susurrar.',
    justHy: 'Քամուն վերագրվում է մարդկային գործողություն՝ շշնջալ։',
  },
  {
    num: 4,
    nameEs: 'Hipérbole',
    nameHy: 'Չափազանցություն',
    defEs: 'Consiste en exagerar una realidad para destacar una idea o emoción.',
    defHy: 'Իրականությունը չափազանցվում է՝ որևէ միտք կամ զգացմունք ընդգծելու համար։',
    exampleEs: 'Te he llamado un millón de veces.',
    exampleHy: 'Ես քեզ միլիոն անգամ զանգել եմ։',
    justEs: 'Se exagera el número de llamadas.',
    justHy: 'Չափազանցվում է զանգերի քանակը։',
  },
  {
    num: 5,
    nameEs: 'Antítesis',
    nameHy: 'Հակադրություն',
    defEs: 'Consiste en contraponer palabras o ideas de significado opuesto.',
    defHy: 'Հակադիր իմաստ ունեցող բառերի կամ գաղափարների հակադրություն։',
    exampleEs: 'Mientras unos ríen, otros lloran.',
    exampleHy: 'Մինչ ոմանք ծիծաղում են, մյուսները լաց են լինում։',
    justEs: 'Se contraponen dos acciones opuestas: reír y llorar.',
    justHy: 'Հակադրվում են երկու հակադիր գործողություններ՝ ծիծաղել և լաց լինել։',
  },
  {
    num: 6,
    nameEs: 'Paradoja',
    nameHy: 'Պարադոքս',
    defEs: 'Presenta dos ideas aparentemente contradictorias que pueden tener un sentido más profundo.',
    defHy: 'Ներկայացվում են իրար հակասող թվացող գաղափարներ, որոնք կարող են ավելի խոր իմաստ ունենալ։',
    exampleEs: 'Cuanto más aprendo, menos sé.',
    exampleHy: 'Որքան շատ եմ սովորում, այնքան քիչ գիտեմ։',
    justEs: 'Parece contradictorio aprender más y saber menos, pero expresa que al aprender descubrimos cuánto nos queda por conocer.',
    justHy: 'Ավելի շատ սովորելը և ավելի քիչ իմանալը հակասական են թվում, սակայն արտահայտում են այն միտքը, որ սովորելիս հասկանում ենք, թե որքան բան դեռ չգիտենք։',
  },
  {
    num: 7,
    nameEs: 'Sinestesia',
    nameHy: 'Զգայախառնություն',
    defEs: 'Consiste en mezclar sensaciones que pertenecen a sentidos diferentes.',
    defHy: 'Տարբեր զգայարաններին պատկանող զգացողությունների միավորում։',
    exampleEs: 'Una voz dulce.',
    exampleHy: 'Քաղցր ձայն։',
    justEs: 'Se relaciona el oído con el gusto.',
    justHy: 'Միավորվում են լսողությունը և համի զգացողությունը։',
  },
  {
    num: 8,
    nameEs: 'Polisíndeton',
    nameHy: 'Բազմաշաղկապություն',
    defEs: 'Consiste en repetir conjunciones de manera expresiva.',
    defHy: 'Շաղկապների բազմակի կրկնություն՝ արտահայտչական նպատակով։',
    exampleEs: 'Y canta, y ríe, y baila, y sueña.',
    exampleHy: 'Եվ երգում է, և ծիծաղում, և պարում, և երազում։',
    justEs: 'Se repite varias veces la conjunción «y».',
    justHy: 'Մի քանի անգամ կրկնվում է «y» շաղկապը։',
  },
  {
    num: 9,
    nameEs: 'Asíndeton',
    nameHy: 'Անշաղկապություն',
    defEs: 'Consiste en eliminar conjunciones para dar rapidez o intensidad a una expresión.',
    defHy: 'Շաղկապները բաց են թողնվում՝ խոսքին արագություն կամ արտահայտչականություն հաղորդելու համար։',
    exampleEs: 'Llegué, vi, vencí.',
    exampleHy: 'Եկա, տեսա, հաղթեցի։',
    justEs: 'Se eliminan las conjunciones entre las acciones.',
    justHy: 'Գործողությունների միջև բաց են թողնվում շաղկապները։',
  },
  {
    num: 10,
    nameEs: 'Hipérbaton',
    nameHy: 'Շրջադասություն',
    defEs: 'Consiste en alterar el orden habitual de las palabras.',
    defHy: 'Նախադասության բառերի սովորական դասավորության փոփոխություն։',
    exampleEs: 'Del jardín las flores recogió María.',
    extraNoteEs: 'Orden habitual: María recogió las flores del jardín.',
    exampleHy: 'Մարիան հավաքեց այգու ծաղիկները։',
    justEs: 'Se modifica el orden habitual de los elementos de la oración.',
    justHy: 'Փոխվում է նախադասության անդամների սովորական հերթականությունը։',
  },
  {
    num: 11,
    nameEs: 'Pleonasmo',
    nameHy: 'Ավելաբանություն',
    defEs: 'Consiste en utilizar palabras que repiten una información ya expresada para reforzar una idea.',
    defHy: 'Օգտագործվում են բառեր, որոնք կրկնում են արդեն արտահայտված իմաստը՝ այն ընդգծելու համար։',
    exampleEs: 'Lo vi con mis propios ojos.',
    exampleHy: 'Ես դա իմ սեփական աչքերով տեսա։',
    justEs: 'La expresión «con mis propios ojos» refuerza el significado de «vi».',
    justHy: '«Իմ սեփական աչքերով» արտահայտությունը կրկնում և ընդգծում է «տեսա» բառի իմաստը։',
  },
  {
    num: 12,
    nameEs: 'Anáfora',
    nameHy: 'Սկզբնակրկնություն',
    defEs: 'Consiste en repetir una o varias palabras al principio de diferentes versos o frases.',
    defHy: 'Միևնույն բառի կամ բառերի կրկնություն տարբեր տողերի կամ արտահայտությունների սկզբում։',
    exampleEs: 'Quiero vivir. Quiero aprender. Quiero soñar.',
    exampleHy: 'Ուզում եմ ապրել։ Ուզում եմ սովորել։ Ուզում եմ երազել։',
    justEs: 'Se repite la palabra «quiero» al principio de cada frase.',
    justHy: 'Յուրաքանչյուր նախադասության սկզբում կրկնվում է «quiero» բառը։',
  },
  {
    num: 13,
    nameEs: 'Ironía',
    nameHy: 'Հեգնանք',
    defEs: 'Consiste en expresar algo dando a entender un significado diferente o contrario, normalmente con intención humorística o crítica.',
    defHy: 'Արտահայտվում է մի բան՝ իրականում ակնարկելով այլ կամ հակառակ իմաստ, հաճախ հումորային կամ քննադատական նպատակով։',
    exampleEs: '¡Qué puntual eres! (A una persona que llega una hora tarde).',
    exampleHy: 'Ի՜նչ ճշտապահ ես։ (Ասվում է մեկ ժամ ուշացած մարդուն)։',
    justEs: 'Se dice lo contrario de lo que realmente se quiere expresar.',
    justHy: 'Ասվում է իրականում արտահայտել ցանկալի մտքի հակառակը։',
  },
  {
    num: 14,
    nameEs: 'Paronomasia',
    nameHy: 'Նմանահնչություն',
    defEs: 'Consiste en utilizar palabras que tienen sonidos parecidos, pero significados diferentes.',
    defHy: 'Օգտագործվում են նման հնչողություն, բայց տարբեր իմաստ ունեցող բառեր։',
    exampleEs: 'El que parte y reparte se queda con la mejor parte.',
    exampleHy: 'Նա, ով բաժանում և բաշխում է, իր համար պահում է լավագույն մասը։',
    justEs: 'Se utilizan palabras de sonido parecido: parte y reparte.',
    justHy: 'Օգտագործվում են նման հնչողություն ունեցող «parte» և «reparte» բառերը։',
  },
  {
    num: 15,
    nameEs: 'Epanadiplosis',
    nameHy: 'Եզրակրկնություն',
    defEs: 'Consiste en repetir la misma palabra al principio y al final de una frase o verso.',
    defHy: 'Միևնույն բառի կրկնություն նախադասության կամ բանաստեղծական տողի սկզբում և վերջում։',
    exampleEs: 'Verde que te quiero verde.',
    exampleHy: 'Կանաչ, ինչքան եմ քեզ սիրում, կանաչ։',
    justEs: 'La palabra «verde» aparece al principio y al final.',
    justHy: '«Verde» բառը կրկնվում է սկզբում և վերջում։',
  },
];

export const SECTION22_DISTINGUISH = [
  { fig: 'Metáfora', ex: 'Eres un sol.', keyHy: 'Նույնացում' },
  { fig: 'Comparación', ex: 'Eres como el sol.', keyHy: 'Համեմատություն՝ como' },
  { fig: 'Personificación', ex: 'El sol me sonrió.', keyHy: 'Մարդկային գործողություն' },
  { fig: 'Hipérbole', ex: 'Hace un millón de grados.', keyHy: 'Չափազանցություն' },
  { fig: 'Antítesis', ex: 'La luz y la oscuridad.', keyHy: 'Հակադիր գաղափարներ' },
  { fig: 'Paradoja', ex: 'Menos es más.', keyHy: 'Թվացյալ հակասություն' },
  { fig: 'Sinestesia', ex: 'Una voz dulce.', keyHy: 'Տարբեր զգայարաններ' },
  { fig: 'Polisíndeton', ex: 'Y tú, y yo, y él.', keyHy: 'Շաղկապի կրկնություն' },
  { fig: 'Asíndeton', ex: 'Corre, salta, juega.', keyHy: 'Շաղկապների բացթողում' },
  { fig: 'Hipérbaton', ex: 'De la casa salió Juan.', keyHy: 'Բառերի կարգի փոփոխություն' },
  { fig: 'Pleonasmo', ex: 'Subir arriba.', keyHy: 'Արդեն առկա իմաստի կրկնություն' },
  { fig: 'Anáfora', ex: 'Hoy canto. Hoy río.', keyHy: 'Կրկնություն սկզբում' },
  { fig: 'Epanadiplosis', ex: 'Libre quiero ser, libre.', keyHy: 'Կրկնություն սկզբում և վերջում' },
  { fig: 'Paronomasia', ex: 'Casa, caza.', keyHy: 'Նման հնչողություն, տարբեր իմաստ' },
];

export const PART7_EXAM_MODEL: ExamQuestionPartVII[] = [
  {
    letter: 'A',
    points: '1 punto',
    qEs: 'Resume el texto.',
    qHy: 'Ամփոփի՛ր տեքստը։',
    whatToDoEs: 'Debemos explicar brevemente quién es el protagonista, qué sucede y qué aprende al final de la historia.',
    whatToDoHy: 'Պետք է համառոտ ներկայացնել, թե ով է գլխավոր հերոսը, ինչ է տեղի ունենում և ինչ է նա սովորում պատմության վերջում։',
    howToStartEs: 'El texto narra la historia de…',
    howToStartHy: 'Տեքստը ներկայացնում է մի պատմություն…',
    answerEs: 'El texto narra la historia de una persona que encuentra un álbum de fotografías familiares en casa de sus abuelos. Su abuela le cuenta historias de su vida y le ayuda a comprender el verdadero valor de los recuerdos. Finalmente, decide conservar estas historias para transmitirlas a las futuras generaciones.',
    answerHy: 'Տեքստը պատմում է մի մարդու մասին, որը տատիկի և պապիկի տանը գտնում է ընտանեկան լուսանկարների ալբոմ։ Տատիկը նրան պատմում է իր կյանքի մասին և օգնում հասկանալ հիշողությունների իրական արժեքը։ Վերջում նա որոշում է պահպանել այդ պատմությունները՝ ապագա սերունդներին փոխանցելու համար։',
    errors: [
      {
        wrongEs: 'En mi opinión, el texto es muy bonito.',
        wrongHy: 'Իմ կարծիքով տեքստը շատ գեղեցիկ է։',
        whyEs: 'No debemos incluir opiniones personales en un resumen.',
        whyHy: 'Ամփոփման մեջ չպետք է ներառել անձնական կարծիք։',
      },
      {
        wrongEs: 'El texto habla de una abuela.',
        wrongHy: 'Տեքստը տատիկի մասին է։',
        whyEs: 'Es demasiado breve y no explica la idea principal.',
        whyHy: 'Չափազանց կարճ է և չի ներկայացնում հիմնական գաղափարը։',
      },
    ],
  },
  {
    letter: 'B',
    points: '1 punto',
    qEs: 'Justifica si este texto pertenece a la literatura culta o popular y por qué.',
    qHy: 'Հիմնավորի՛ր՝ տեքստը պատկանում է հեղինակային գրականությա՞նը, թե՞ ժողովրդական գրականությանը և ինչո՞ւ։',
    whatToDoEs: 'Debemos identificar el tipo de literatura y explicar las características que encontramos en el texto.',
    whatToDoHy: 'Պետք է որոշել գրականության տեսակը և բացատրել, թե ինչ առանձնահատկություններ ենք գտնում տեքստում։',
    howToStartEs: 'Este texto pertenece a la literatura culta porque…',
    howToStartHy: 'Այս տեքստը պատկանում է հեղինակային գրականությանը, որովհետև…',
    answerEs: 'Por sus características, este texto se acerca a la literatura culta porque utiliza un lenguaje elaborado, descripciones detalladas y figuras literarias, como las metáforas. Además, presenta una narración escrita con un estilo cuidado.',
    answerHy: 'Իր առանձնահատկություններով այս տեքստը մոտ է հեղինակային գրականությանը, քանի որ օգտագործվում են մշակված լեզու, մանրամասն նկարագրություններ և գեղարվեստական արտահայտչամիջոցներ, օրինակ՝ փոխաբերություններ։ Բացի այդ, այն ներկայացնում է գրավոր պատմություն՝ մշակված ոճով։',
    rememberEs: 'En este texto no aparece el nombre del autor. No debemos inventarlo. Justificamos nuestra respuesta mediante las características que podemos observar.',
    rememberHy: 'Այս տեքստում հեղինակի անունը նշված չէ։ Չպետք է հորինել այն։ Պատասխանը հիմնավորում ենք այն առանձնահատկություններով, որոնք տեսնում ենք տեքստում։',
  },
  {
    letter: 'C',
    points: '1 punto',
    qEs: 'Explica con tus palabras las dos expresiones que hay subrayadas en el texto.',
    qHy: 'Սեփական բառերով բացատրի՛ր տեքստում ընդգծված երկու արտահայտությունները։',
    whatToDoEs: 'Debemos interpretar el sentido figurado de cada expresión y explicarlo con nuestras propias palabras.',
    whatToDoHy: 'Պետք է մեկնաբանել յուրաքանչյուր արտահայտության փոխաբերական իմաստը և բացատրել սեփական բառերով։',
    subBlocks: [
      {
        titleEs: 'Primera expresión',
        titleHy: 'Առաջին արտահայտություն',
        quoteEs: '«Sus ojos se llenaron de primavera».',
        quoteHy: '«Նրա աչքերը լցվեցին գարնանով»։',
        subQs: [
          {
            qEs: '¿Tiene sentido literal?',
            qHy: 'Ուղիղ իմաստ ունի՞։',
            aEs: 'No. Los ojos no pueden llenarse literalmente de una estación del año.',
            aHy: 'Ո՛չ։ Աչքերը բառացիորեն չեն կարող լցվել տարվա եղանակով։',
          },
          {
            qEs: '¿Qué representa la primavera?',
            qHy: 'Ի՞նչ է խորհրդանշում գարունը։',
            aEs: 'Representa la alegría, la emoción y la ilusión.',
            aHy: 'Խորհրդանշում է ուրախություն, հուզմունք և ոգևորություն։',
          },
        ],
        answerEs: 'Esta expresión significa que la abuela se emocionó y sintió una gran alegría al ver las fotografías familiares.',
        answerHy: 'Այս արտահայտությունը նշանակում է, որ տատիկը հուզվեց և մեծ ուրախություն զգաց՝ ընտանեկան լուսանկարները տեսնելիս։',
      },
      {
        titleEs: 'Segunda expresión',
        titleHy: 'Երկրորդ արտահայտություն',
        quoteEs: '«Los recuerdos eran las verdaderas joyas de nuestra familia».',
        quoteHy: '«Հիշողությունները մեր ընտանիքի իսկական գանձերն էին»։',
        subQs: [
          {
            qEs: '¿Son realmente joyas?',
            qHy: 'Դրանք իսկապե՞ս զարդեր են։',
            aEs: 'No. Los recuerdos no son objetos materiales.',
            aHy: 'Ո՛չ։ Հիշողությունները նյութական առարկաներ չեն։',
          },
          {
            qEs: '¿Por qué utiliza la palabra «joyas»?',
            qHy: 'Ինչո՞ւ է օգտագործվում «joyas» բառը։',
            aEs: 'Porque las joyas representan algo muy valioso.',
            aHy: 'Քանի որ թանկարժեք զարդերը խորհրդանշում են շատ արժեքավոր մի բան։',
          },
        ],
        answerEs: 'Esta expresión significa que los recuerdos familiares tienen un gran valor emocional y son más importantes que las riquezas materiales.',
        answerHy: 'Այս արտահայտությունը նշանակում է, որ ընտանեկան հիշողություններն ունեն մեծ զգացմունքային արժեք և ավելի կարևոր են, քան նյութական հարստությունը։',
      },
    ],
  },
  {
    letter: 'D',
    points: '1 punto',
    qEs: '¿Dirías que las expresiones que acabas de explicar son alguna figura literaria? ¿Cuál? Justifica tu respuesta.',
    qHy: 'Կասե՞ս, որ նախորդ արտահայտությունները գեղարվեստական արտահայտչամիջոցներ են։ Ո՞ր միջոցներն են։ Հիմնավորի՛ր պատասխանը։',
    whatToDoEs: 'Debemos identificar la figura literaria y explicar por qué pertenece a ese tipo.',
    whatToDoHy: 'Պետք է ճանաչել գեղարվեստական արտահայտչամիջոցը և բացատրել, թե ինչու է այն պատկանում տվյալ տեսակին։',
    howToStartEs: 'Sí, ambas expresiones son metáforas porque…',
    howToStartHy: 'Այո՛, երկու արտահայտություններն էլ փոխաբերություններ են, որովհետև…',
    answerEs: 'Sí, ambas expresiones son metáforas porque relacionan dos realidades diferentes mediante un significado figurado. En la primera, la primavera representa la alegría de la abuela. En la segunda, las joyas representan el valor de los recuerdos familiares.',
    answerHy: 'Այո՛, երկու արտահայտություններն էլ փոխաբերություններ են, քանի որ փոխաբերական իմաստի միջոցով կապում են երկու տարբեր երևույթներ։ Առաջին արտահայտության մեջ գարունը խորհրդանշում է տատիկի ուրախությունը, իսկ երկրորդում թանկարժեք զարդերը խորհրդանշում են ընտանեկան հիշողությունների արժեքը։',
    extraQuestions: [
      {
        qEs: '¿Por qué no son comparaciones?',
        qHy: 'Ինչո՞ւ դրանք համեմատություններ չեն։',
        aEs: 'Porque no se utiliza ningún nexo comparativo como «como» o «igual que», sino que se establece directamente una identificación figurada.',
        aHy: 'Քանի որ չեն օգտագործվում «ինչպես» կամ «նման» համեմատական կապակցիչները, այլ ուղղակիորեն կատարվում է փոխաբերական նույնացում։',
      },
    ],
  },
  {
    letter: 'E',
    points: '1 punto',
    qEs: '¿A qué género literario pertenece el texto? Justifica tu respuesta con ejemplos del texto.',
    qHy: 'Ո՞ր գրական ժանրին է պատկանում տեքստը։ Հիմնավորի՛ր պատասխանը տեքստից վերցված օրինակներով։',
    whatToDoEs: 'Identificar el género literario, mencionar sus características y buscar ejemplos concretos en el texto.',
    whatToDoHy: 'Որոշել գրական ժանրը, նշել դրա առանձնահատկությունները և բերել կոնկրետ օրինակներ տեքստից։',
    howToStartEs: 'Este texto pertenece al género narrativo porque…',
    howToStartHy: 'Այս տեքստը պատկանում է պատմողական ժանրին, որովհետև…',
    answerEs: 'Este texto pertenece al género narrativo porque cuenta una serie de acontecimientos protagonizados por unos personajes. Tiene un narrador protagonista que cuenta la historia en primera persona, como podemos observar en las expresiones «decidí subir al desván» y «encontré un pequeño álbum de fotografías». Además, los acontecimientos suceden en un tiempo y espacio determinados.',
    answerHy: 'Այս տեքստը պատկանում է պատմողական ժանրին, քանի որ պատմում է հերոսների մասնակցությամբ տեղի ունեցող իրադարձությունների մասին։ Այն ունի գլխավոր հերոս-պատմող, որը պատմությունը ներկայացնում է առաջին դեմքով։ Դա տեսնում ենք «որոշեցի բարձրանալ ձեղնահարկ» և «գտա լուսանկարների մի փոքրիկ ալբոմ» արտահայտություններում։ Բացի այդ, իրադարձությունները տեղի են ունենում որոշակի ժամանակում և վայրում։',
    extraQuestions: [
      {
        qEs: '¿Por qué no pertenece al género lírico?',
        qHy: 'Ինչո՞ւ չի պատկանում քնարական ժանրին։',
        aEs: 'Porque su finalidad principal es contar una historia, aunque también exprese sentimientos.',
        aHy: 'Քանի որ հիմնական նպատակը պատմություն ներկայացնելն է, թեև այն նաև զգացմունքներ է արտահայտում։',
      },
      {
        qEs: '¿Por qué no pertenece al género dramático?',
        qHy: 'Ինչո՞ւ չի պատկանում թատերական ժանրին։',
        aEs: 'Porque la historia se presenta mediante un narrador y no está estructurada como una obra teatral.',
        aHy: 'Քանի որ պատմությունը ներկայացվում է պատմողի միջոցով և կառուցված չէ որպես թատերական ստեղծագործություն։',
      },
    ],
  },
  {
    letter: 'F',
    points: '1 punto',
    qEs: '¿Dirías que este texto tiene lenguaje literario? Justifica tu respuesta.',
    qHy: 'Կասե՞ս, որ այս տեքստում օգտագործվում է գեղարվեստական լեզու։ Հիմնավորի՛ր պատասխանը։',
    whatToDoEs: 'Debemos explicar si el lenguaje es expresivo, creativo y figurado, y aportar ejemplos del texto.',
    whatToDoHy: 'Պետք է բացատրել՝ լեզուն արտահայտի՞չ է, ստեղծագործակա՞ն և փոխաբերակա՞ն, և բերել օրինակներ տեքստից։',
    howToStartEs: 'Sí, este texto utiliza lenguaje literario porque…',
    howToStartHy: 'Այո՛, այս տեքստում օգտագործվում է գեղարվեստական լեզու, որովհետև…',
    answerEs: 'Sí, este texto utiliza lenguaje literario porque emplea metáforas, descripciones y expresiones figuradas para transmitir sentimientos y crear imágenes en la imaginación del lector. Por ejemplo, «sus ojos se llenaron de primavera» y «los recuerdos eran las verdaderas joyas de nuestra familia».',
    answerHy: 'Այո՛, այս տեքստում օգտագործվում է գեղարվեստական լեզու, քանի որ կիրառվում են փոխաբերություններ, նկարագրություններ և փոխաբերական արտահայտություններ՝ զգացմունքներ փոխանցելու և ընթերցողի երևակայության մեջ պատկերներ ստեղծելու համար։ Օրինակ՝ «նրա աչքերը լցվեցին գարնանով» և «հիշողությունները մեր ընտանիքի իսկական գանձերն էին»։',
  },
];

export const PART8_EXAM_FIGURES: ExamSentencePartVIII[] = [
  {
    num: 1,
    sentenceEs: 'La alarma le gritó que se había terminado el descanso.',
    sentenceHy: 'Զարթուցիչը գոռաց նրան, որ հանգիստն ավարտվել է։',
    figureEs: 'Personificación',
    figureHy: 'Անձնավորում',
    justEs: 'Se atribuye a la alarma una acción humana: gritar.',
    justHy: 'Զարթուցիչին վերագրվում է մարդկային գործողություն՝ գոռալ։',
  },
  {
    num: 2,
    sentenceEs: 'Salió volando por los aires.',
    sentenceHy: 'Նա օդով թռչելով դուրս եկավ։',
    figureEs: 'Pleonasmo',
    figureHy: 'Ավելաբանություն',
    justEs: 'La expresión «por los aires» refuerza una información que ya está presente en la palabra «volando».',
    justHy: '«Օդով» արտահայտությունը կրկնում և ընդգծում է «թռչելով» բառի մեջ արդեն առկա իմաստը։',
    altNoteEs: 'Según el contexto, también podría interpretarse como una hipérbole.',
    altNoteHy: 'Համատեքստից կախված՝ կարող է նաև մեկնաբանվել որպես չափազանցություն։',
  },
  {
    num: 3,
    sentenceEs: 'Ese chiste que me contó Laura me hizo morir de la risa.',
    sentenceHy: 'Լաուրայի պատմած կատակից ես ծիծաղից մեռա։',
    figureEs: 'Hipérbole',
    figureHy: 'Չափազանցություն',
    justEs: 'Se exagera la intensidad de la risa al afirmar que una persona muere de tanto reír.',
    justHy: 'Չափազանցվում է ծիծաղի ուժգնությունը՝ ասելով, որ մարդը ծիծաղից մահացել է։',
  },
  {
    num: 4,
    sentenceEs: 'Ni había sol, ni luna, ni noche, ni día.',
    sentenceHy: 'Չկար ո՛չ արև, ո՛չ լուսին, ո՛չ գիշեր, ո՛չ ցերեկ։',
    figureEs: 'Polisíndeton',
    figureHy: 'Բազմաշաղկապություն',
    justEs: 'Se repite varias veces la conjunción «ni» para intensificar la expresión.',
    justHy: 'Արտահայտությունն ընդգծելու համար մի քանի անգամ կրկնվում է «ni» շաղկապը։',
  },
  {
    num: 5,
    sentenceEs: 'Soy tan inteligente que a veces no entiendo una palabra de lo que digo.',
    sentenceHy: 'Ես այնքան խելացի եմ, որ երբեմն չեմ հասկանում իմ ասածներից ոչ մի բառ։',
    figureEs: 'Paradoja',
    figureHy: 'Պարադոքս',
    justEs: 'Se presentan dos ideas aparentemente contradictorias: ser muy inteligente y no comprender lo que uno mismo dice.',
    justHy: 'Ներկայացվում են իրար հակասող թվացող երկու գաղափարներ՝ շատ խելացի լինելը և սեփական խոսքը չհասկանալը։',
    altNoteEs: 'También puede interpretarse como una ironía, porque la afirmación tiene una intención humorística.',
    altNoteHy: 'Այն կարող է նաև մեկնաբանվել որպես հեգնանք, քանի որ արտահայտությունն ունի հումորային բնույթ։',
  },
  {
    num: 6,
    sentenceEs: 'Volverán las oscuras golondrinas en tu balcón sus nidos a colgar.',
    sentenceHy: 'Մուգ ծիծեռնակները կվերադառնան՝ քո պատշգամբում իրենց բները կախելու։',
    figureEs: 'Hipérbaton',
    figureHy: 'Շրջադասություն',
    justEs: 'Se altera el orden habitual de las palabras.',
    justHy: 'Փոխվում է բառերի սովորական հերթականությունը։',
    normalOrderEs: 'Las oscuras golondrinas volverán a colgar sus nidos en tu balcón.',
  },
];

export const PART9_EX1_TRUE_FALSE: TrueFalseItem[] = [
  {
    num: 1,
    es: 'Un resumen debe incluir todos los detalles del texto.',
    hy: 'Ամփոփումը պետք է ներառի տեքստի բոլոր մանրամասները։',
    answer: false,
    justEs: 'Falso: un resumen solo recoge las ideas principales y elimina los detalles secundarios.',
    justHy: 'Սխալ է․ ամփոփումը ներառում է միայն հիմնական մտքերը և հեռացնում է երկրորդական մանրամասները։',
  },
  {
    num: 2,
    es: 'El protagonista encuentra un álbum familiar.',
    hy: 'Գլխավոր հերոսը գտնում է ընտանեկան ալբոմ։',
    answer: true,
    justEs: 'Verdadero: el protagonista encuentra un pequeño álbum de fotografías en el desván.',
    justHy: 'Ճիշտ է․ գլխավոր հերոսը ձեղնահարկում գտնում է լուսանկարների փոքրիկ ալբոմ։',
  },
  {
    num: 3,
    es: 'El texto pertenece al género dramático.',
    hy: 'Տեքստը պատկանում է թատերական ժանրին։',
    answer: false,
    justEs: 'Falso: pertenece al género narrativo porque tiene un narrador que cuenta una historia.',
    justHy: 'Սխալ է․ պատկանում է պատմողական ժանրին, քանի որ ունի պատմող, որը պատմություն է ներկայացնում։',
  },
  {
    num: 4,
    es: 'El narrador cuenta la historia en primera persona.',
    hy: 'Պատմողը պատմությունը ներկայացնում է առաջին դեմքով։',
    answer: true,
    justEs: 'Verdadero: usa verbos en primera persona como «decidí», «encontré» y «comprendí».',
    justHy: 'Ճիշտ է․ օգտագործվում են առաջին դեմքի բայեր՝ «decidí», «encontré», «comprendí»։',
  },
  {
    num: 5,
    es: '«Sus ojos se llenaron de primavera» es una expresión literal.',
    hy: '«Նրա աչքերը լցվեցին գարնանով» արտահայտությունն ունի ուղիղ իմաստ։',
    answer: false,
    justEs: 'Falso: es una expresión figurada (metáfora) que expresa emoción y alegría.',
    justHy: 'Սխալ է․ դա փոխաբերական արտահայտություն է (փոխաբերություն), որն արտահայտում է հուզմունք և ուրախություն։',
  },
  {
    num: 6,
    es: 'La literatura popular se transmite tradicionalmente de forma oral.',
    hy: 'Ժողովրդական գրականությունն ավանդաբար փոխանցվում է բանավոր ձևով։',
    answer: true,
    justEs: 'Verdadero: la literatura popular pasa oralmente de generación en generación.',
    justHy: 'Ճիշտ է․ ժողովրդական գրականությունը բանավոր կերպով փոխանցվում է սերնդից սերունդ։',
  },
  {
    num: 7,
    es: 'El protagonista considera más importantes las riquezas materiales que los recuerdos al final de la historia.',
    hy: 'Պատմության վերջում հերոսը նյութական հարստությունն ավելի կարևոր է համարում, քան հիշողությունները։',
    answer: false,
    justEs: 'Falso: al final descubre que los recuerdos familiares son más valiosos que los objetos materiales.',
    justHy: 'Սխալ է․ վերջում նա բացահայտում է, որ ընտանեկան հիշողություններն ավելի արժեքավոր են, քան նյութական իրերը։',
  },
  {
    num: 8,
    es: 'En una justificación debemos explicar por qué.',
    hy: 'Հիմնավորման մեջ պետք է բացատրենք, թե ինչու։',
    answer: true,
    justEs: 'Verdadero: justificar consiste en explicar la razón de nuestra respuesta y aportar ejemplos si es necesario.',
    justHy: 'Ճիշտ է․ հիմնավորել նշանակում է բացատրել մեր պատասխանի պատճառը և անհրաժեշտության դեպքում օրինակ բերել։',
  },
];

export const PART9_EX2_FIGURES_QUIZ: FigureQuizItem[] = [
  {
    num: 1,
    es: 'Las estrellas bailaban en el cielo.',
    hy: 'Աստղերը պարում էին երկնքում։',
    options: [
      { es: 'Metáfora', hy: 'Փոխաբերություն' },
      { es: 'Personificación', hy: 'Անձնավորում' },
      { es: 'Hipérbole', hy: 'Չափազանցություն' },
      { es: 'Antítesis', hy: 'Հակադրություն' },
    ],
    correctIndex: 1,
  },
  {
    num: 2,
    es: 'Tengo tanta hambre que me comería una montaña.',
    hy: 'Ես այնքան սոված եմ, որ մի ամբողջ լեռ կուտեի։',
    options: [
      { es: 'Sinestesia', hy: 'Զգայախառնություն' },
      { es: 'Hipérbaton', hy: 'Շրջադասություն' },
      { es: 'Hipérbole', hy: 'Չափազանցություն' },
      { es: 'Anáfora', hy: 'Սկզբնակրկնություն' },
    ],
    correctIndex: 2,
  },
  {
    num: 3,
    es: 'Sus manos eran de hielo.',
    hy: 'Նրա ձեռքերը սառույց էին։',
    options: [
      { es: 'Metáfora', hy: 'Փոխաբերություն' },
      { es: 'Comparación', hy: 'Համեմատություն' },
      { es: 'Polisíndeton', hy: 'Բազմաշաղկապություն' },
      { es: 'Ironía', hy: 'Հեգնանք' },
    ],
    correctIndex: 0,
  },
  {
    num: 4,
    es: 'Su cabello brillaba como el oro.',
    hy: 'Նրա մազերը փայլում էին ոսկու պես։',
    options: [
      { es: 'Pleonasmo', hy: 'Ավելաբանություն' },
      { es: 'Paradoja', hy: 'Պարադոքս' },
      { es: 'Personificación', hy: 'Անձնավորում' },
      { es: 'Comparación', hy: 'Համեմատություն' },
    ],
    correctIndex: 3,
  },
  {
    num: 5,
    es: 'Y corre, y salta, y juega, y canta.',
    hy: 'Եվ վազում է, և ցատկում, և խաղում, և երգում։',
    options: [
      { es: 'Anáfora', hy: 'Սկզբնակրկնություն' },
      { es: 'Polisíndeton', hy: 'Բազմաշաղկապություն' },
      { es: 'Asíndeton', hy: 'Անշաղկապություն' },
      { es: 'Hipérbaton', hy: 'Շրջադասություն' },
    ],
    correctIndex: 1,
  },
  {
    num: 6,
    es: 'Escuché una voz dulce.',
    hy: 'Ես քաղցր ձայն լսեցի։',
    options: [
      { es: 'Sinestesia', hy: 'Զգայախառնություն' },
      { es: 'Antítesis', hy: 'Հակադրություն' },
      { es: 'Paradoja', hy: 'Պարադոքս' },
      { es: 'Hipérbole', hy: 'Չափազանցություն' },
    ],
    correctIndex: 0,
  },
  {
    num: 7,
    es: 'Menos es más.',
    hy: 'Քիչը շատ է։',
    options: [
      { es: 'Comparación', hy: 'Համեմատություն' },
      { es: 'Personificación', hy: 'Անձնավորում' },
      { es: 'Paradoja', hy: 'Պարադոքս' },
      { es: 'Pleonasmo', hy: 'Ավելաբանություն' },
    ],
    correctIndex: 2,
  },
  {
    num: 8,
    es: 'De sus ojos caían lágrimas.',
    hy: 'Նրա աչքերից արցունքներ էին թափվում։',
    options: [
      { es: 'Hipérbaton', hy: 'Շրջադասություն' },
      { es: 'Metáfora', hy: 'Փոխաբերություն' },
      { es: 'Anáfora', hy: 'Սկզբնակրկնություն' },
      { es: 'Sinestesia', hy: 'Զգայախառնություն' },
    ],
    correctIndex: 0,
  },
  {
    num: 9,
    es: 'Lo escuché con mis propios oídos.',
    hy: 'Ես դա իմ սեփական ականջներով լսեցի։',
    options: [
      { es: 'Ironía', hy: 'Հեգնանք' },
      { es: 'Antítesis', hy: 'Հակադրություն' },
      { es: 'Pleonasmo', hy: 'Ավելաբանություն' },
      { es: 'Paradoja', hy: 'Պարադոքս' },
    ],
    correctIndex: 2,
  },
  {
    num: 10,
    es: 'Aquí vivo, aquí sueño, aquí espero.',
    hy: 'Այստեղ ապրում եմ, այստեղ երազում, այստեղ սպասում։',
    options: [
      { es: 'Polisíndeton', hy: 'Բազմաշաղկապություն' },
      { es: 'Anáfora', hy: 'Սկզբնակրկնություն' },
      { es: 'Sinestesia', hy: 'Զգայախառնություն' },
      { es: 'Hipérbole', hy: 'Չափազանցություն' },
    ],
    correctIndex: 1,
  },
];

export const PART9_EX3_FILL_BLANKS: FillBlankItem[] = [
  {
    num: 1,
    beforeEs: 'El texto pertenece al género ',
    afterEs: ' porque cuenta una historia.',
    hy: 'Տեքստը պատկանում է ______ ժանրին, քանի որ պատմություն է ներկայացնում։',
    accepted: ['narrativo'],
    displayAnswerEs: 'narrativo',
    displayAnswerHy: 'պատմողական',
  },
  {
    num: 2,
    beforeEs: 'El narrador cuenta la historia en ',
    afterEs: ' persona.',
    hy: 'Պատմողը պատմությունը ներկայացնում է ______ դեմքով։',
    accepted: ['primera', '1.ª', '1ª', '1'],
    displayAnswerEs: 'primera',
    displayAnswerHy: 'առաջին',
  },
  {
    num: 3,
    beforeEs: 'Un resumen recoge las ideas ',
    afterEs: ' del texto.',
    hy: 'Ամփոփումը ներառում է տեքստի ______ մտքերը։',
    accepted: ['principales', 'esenciales', 'fundamentales'],
    displayAnswerEs: 'principales',
    displayAnswerHy: 'հիմնական',
  },
  {
    num: 4,
    beforeEs: 'La literatura popular se transmite tradicionalmente de forma ',
    afterEs: '.',
    hy: 'Ժողովրդական գրականությունն ավանդաբար փոխանցվում է ______ ձևով։',
    accepted: ['oral'],
    displayAnswerEs: 'oral',
    displayAnswerHy: 'բանավոր',
  },
  {
    num: 5,
    beforeEs: 'Una exageración recibe el nombre de ',
    afterEs: '.',
    hy: 'Չափազանցված արտահայտությունը կոչվում է ______։',
    accepted: ['hiperbole', 'hipérbole'],
    displayAnswerEs: 'hipérbole',
    displayAnswerHy: 'չափազանցություն',
  },
  {
    num: 6,
    beforeEs: 'Cuando se altera el orden habitual de las palabras, hablamos de ',
    afterEs: '.',
    hy: 'Երբ փոխվում է բառերի սովորական կարգը, խոսում ենք ______ մասին։',
    accepted: ['hiperbaton', 'hipérbaton'],
    displayAnswerEs: 'hipérbaton',
    displayAnswerHy: 'շրջադասություն',
  },
];

export const PART10_JUSTIFICATION = {
  ruleEs: 'Cuando el profesor escribe «Justifica tu respuesta», no es suficiente responder con una sola palabra. Debemos explicar la razón y utilizar un ejemplo del texto cuando se solicite.',
  ruleHy: 'Երբ ուսուցիչը գրում է «Justifica tu respuesta», բավարար չէ պատասխանել միայն մեկ բառով։ Պետք է բացատրել պատճառը և անհրաժեշտության դեպքում օրինակ բերել տեքստից։',
  formula: [
    { stepEs: 'RESPUESTA', stepHy: 'ՊԱՏԱՍԽԱՆ', textEs: 'Es una metáfora.', textHy: 'Սա փոխաբերություն է։' },
    { stepEs: 'JUSTIFICACIÓN', stepHy: 'ՀԻՄՆԱՎՈՐՈՒՄ', textEs: 'Porque se utilizan palabras con un significado figurado.', textHy: 'Քանի որ օգտագործվում են փոխաբերական իմաստով բառեր։' },
    { stepEs: 'EJEMPLO', stepHy: 'ՕՐԻՆԱԿ', textEs: 'Los recuerdos son las joyas de la familia.', textHy: 'Հիշողություններն ընտանիքի գանձերն են։' },
  ],
  compare: [
    { incEs: 'Es narrativo.', compEs: 'Es narrativo porque cuenta unos acontecimientos y tiene un narrador.', compHy: 'Պատմողական է, քանի որ ներկայացնում է իրադարձություններ և ունի պատմող։' },
    { incEs: 'Es una metáfora.', compEs: 'Es una metáfora porque identifica los recuerdos con las joyas.', compHy: 'Փոխաբերություն է, քանի որ հիշողությունները նույնացվում են թանկարժեք զարդերի հետ։' },
    { incEs: 'Sí, es literario.', compEs: 'Sí, porque utiliza expresiones figuradas para transmitir emociones.', compHy: 'Այո՛, քանի որ օգտագործում է փոխաբերական արտահայտություններ՝ զգացմունքներ փոխանցելու համար։' },
    { incEs: 'Es una hipérbole.', compEs: 'Es una hipérbole porque exagera una realidad.', compHy: 'Չափազանցություն է, քանի որ չափազանցնում է իրականությունը։' },
    { incEs: 'Es literatura popular.', compEs: 'Es literatura popular porque pertenece a la tradición oral.', compHy: 'Ժողովրդական գրականություն է, քանի որ պատկանում է բանավոր ավանդույթին։' },
  ],
  usefulWords: [
    { es: 'Porque', hy: 'Որովհետև' },
    { es: 'Ya que', hy: 'Քանի որ' },
    { es: 'Puesto que', hy: 'Քանի որ' },
    { es: 'Además', hy: 'Բացի այդ' },
    { es: 'Por ejemplo', hy: 'Օրինակ' },
    { es: 'Como podemos observar', hy: 'Ինչպես կարող ենք նկատել' },
    { es: 'Esto demuestra que', hy: 'Սա ապացուցում է, որ' },
    { es: 'Se caracteriza por', hy: 'Բնութագրվում է' },
    { es: 'Se puede identificar', hy: 'Կարելի է ճանաչել' },
    { es: 'Se utiliza para', hy: 'Օգտագործվում է՝ նպատակով' },
    { es: 'El autor expresa', hy: 'Հեղինակն արտահայտում է' },
    { es: 'El narrador cuenta', hy: 'Պատմողը պատմում է' },
    { es: 'Se refiere a', hy: 'Վերաբերում է' },
    { es: 'Consiste en', hy: 'Կայանում է նրանում, որ' },
    { es: 'Por lo tanto', hy: 'Հետևաբար' },
    { es: 'Sin embargo', hy: 'Սակայն' },
    { es: 'Finalmente', hy: 'Վերջում' },
  ],
};

export const PART11_FINAL_REVIEW_QA: QAItem[] = [
  {
    id: 'p11-1',
    qEs: '1. ¿Qué es un resumen?',
    qHy: 'Ի՞նչ է ամփոփումը։',
    aEs: 'Es una versión breve de un texto que recoge sus ideas principales con nuestras propias palabras, sin opiniones personales ni detalles innecesarios.',
    aHy: 'Տեքստի համառոտ տարբերակն է, որը սեփական բառերով ներկայացնում է հիմնական մտքերը՝ առանց անձնական կարծիքի կամ ավելորդ մանրամասների։',
  },
  {
    id: 'p11-2',
    qEs: '2. ¿Qué es la idea principal?',
    qHy: 'Ի՞նչ է հիմնական գաղափարը։',
    aEs: 'Es el mensaje o pensamiento más importante que el texto quiere transmitir.',
    aHy: 'Ամենակարևոր միտքը կամ ուղերձն է, որը տեքստը ցանկանում է փոխանցել։',
  },
  {
    id: 'p11-3',
    qEs: '3. ¿Podemos incluir nuestra opinión en un resumen?',
    qHy: 'Կարո՞ղ ենք ամփոփման մեջ անձնական կարծիք արտահայտել։',
    aEs: 'No, el resumen debe ser objetivo y reflejar únicamente las ideas del texto original.',
    aHy: 'Ո՛չ, ամփոփումը պետք է լինի օբյեկտիվ և արտացոլի միայն բնօրինակ տեքստի մտքերը։',
  },
  {
    id: 'p11-4',
    qEs: '4. ¿Qué es la literatura culta?',
    qHy: 'Ի՞նչ է հեղինակային գրականությունը։',
    aEs: 'Es la literatura creada por autores generalmente conocidos, transmitida principalmente por escrito y caracterizada por un lenguaje elaborado y recursos literarios.',
    aHy: 'Հիմնականում հայտնի հեղինակների ստեղծած գրականությունն է, որը փոխանցվում է գրավոր ձևով և առանձնանում է մշակված լեզվով ու գեղարվեստական միջոցներով։',
  },
  {
    id: 'p11-5',
    qEs: '5. ¿Qué es la literatura popular?',
    qHy: 'Ի՞նչ է ժողովրդական գրականությունը։',
    aEs: 'Es la literatura que pertenece a la tradición de un pueblo, suele ser anónima y se transmite tradicionalmente de forma oral de generación en generación.',
    aHy: 'Ժողովրդի ավանդույթներին պատկանող գրականությունն է, որի հեղինակները սովորաբար անհայտ են, և այն ավանդաբար բանավոր փոխանցվում է սերնդից սերունդ։',
  },
  {
    id: 'p11-6',
    qEs: '6. ¿Cuáles son los tres géneros literarios principales?',
    qHy: 'Որո՞նք են երեք հիմնական գրական ժանրերը։',
    aEs: 'El género narrativo (narrativa), el género lírico (lírica) y el género dramático (teatro).',
    aHy: 'Պատմողական ժանրը, քնարական ժանրը և թատերական (դրամատիկական) ժանրը։',
  },
  {
    id: 'p11-7',
    qEs: '7. ¿Qué es un narrador?',
    qHy: 'Ո՞վ է պատմողը։',
    aEs: 'Es la voz que cuenta los acontecimientos de una historia (puede ser protagonista, testigo u omnisciente).',
    aHy: 'Այն ձայնն է, որը պատմում է պատմության իրադարձությունները (կարող է լինել գլխավոր հերոս, ականատես կամ ամենագետ)։',
  },
  {
    id: 'p11-8',
    qEs: '8. ¿Qué es una metáfora?',
    qHy: 'Ի՞նչ է փոխաբերությունը։',
    aEs: 'Es una figura literaria que identifica una realidad con otra por una relación de semejanza, sin utilizar un nexo comparativo explícito.',
    aHy: 'Գեղարվեստական արտահայտչամիջոց է, որը նմանության հիման վրա մի երևույթը նույնացնում է մեկ այլ երևույթի հետ՝ առանց համեմատական կապակցիչի։',
  },
  {
    id: 'p11-9',
    qEs: '9. ¿Qué es una personificación?',
    qHy: 'Ի՞նչ է անձնավորումը։',
    aEs: 'Es una figura literaria que atribuye cualidades o acciones humanas a objetos, animales o fenómenos naturales.',
    aHy: 'Գեղարվեստական արտահայտչամիջոց է, որն առարկաներին, կենդանիներին կամ բնության երևույթներին վերագրում է մարդկային հատկանիշներ կամ գործողություններ։',
  },
  {
    id: 'p11-10',
    qEs: '10. ¿Qué es una hipérbole?',
    qHy: 'Ի՞նչ է չափազանցությունը։',
    aEs: 'Es una figura literaria que consiste en exagerar una realidad para destacar una idea o emoción.',
    aHy: 'Գեղարվեստական արտահայտչամիջոց է, որը չափազանցնում է իրականությունը՝ միտքը կամ զգացմունքն ընդգծելու համար։',
  },
  {
    id: 'p11-11',
    qEs: '11. ¿Qué es el lenguaje literario?',
    qHy: 'Ի՞նչ է գեղարվեստական լեզուն։',
    aEs: 'Es una forma expresiva y creativa de utilizar las palabras para transmitir emociones, crear imágenes y producir un efecto estético.',
    aHy: 'Բառերի արտահայտիչ և ստեղծագործական կիրառման ձև է՝ զգացմունքներ փոխանցելու, պատկերներ ստեղծելու և գեղագիտական ազդեցություն գործելու համար։',
  },
  {
    id: 'p11-12',
    qEs: '12. ¿Qué significa justificar una respuesta?',
    qHy: 'Ի՞նչ է նշանակում հիմնավորել պատասխանը։',
    aEs: 'Significa explicar el porqué de nuestra respuesta usando razones claras y, cuando se pide, aportando ejemplos del texto.',
    aHy: 'Նշանակում է բացատրել մեր պատասխանի պատճառը հստակ փաստարկներով և անհրաժեշտության դեպքում տեքստից օրինակներ բերելով։',
  },
];

export const PART11_CALCULATOR_ITEMS = [
  { id: 'A', labelEs: 'A. Resumen', labelHy: 'Ամփոփում' },
  { id: 'B', labelEs: 'B. Literatura culta o popular', labelHy: 'Հեղինակային կամ ժողովրդական գրականություն' },
  { id: 'C', labelEs: 'C. Expresiones figuradas', labelHy: 'Փոխաբերական արտահայտություններ' },
  { id: 'D', labelEs: 'D. Identificación y justificación', labelHy: 'Ճանաչում և հիմնավորում' },
  { id: 'E', labelEs: 'E. Género literario', labelHy: 'Գրական ժանր' },
  { id: 'F', labelEs: 'F. Lenguaje literario', labelHy: 'Գեղարվեստական լեզու' },
];

export const PART11_CALCULATOR_FIGURES = [
  { id: 'f1', labelEs: 'Personificación (+0,5)', labelHy: 'Անձնավորում' },
  { id: 'f2', labelEs: 'Pleonasmo (+0,5)', labelHy: 'Ավելաբանություն' },
  { id: 'f3', labelEs: 'Hipérbole (+0,5)', labelHy: 'Չափազանցություն' },
  { id: 'f4', labelEs: 'Polisíndeton (+0,5)', labelHy: 'Բազմաշաղկապություն' },
  { id: 'f5', labelEs: 'Paradoja (+0,5)', labelHy: 'Պարադոքս' },
  { id: 'f6', labelEs: 'Hipérbaton (+0,5)', labelHy: 'Շրջադասություն' },
];

export const PART11_CHECKLIST: BilingualPair[] = [
  { es: 'Sé hacer un resumen sin copiar el texto.', hy: 'Կարողանում եմ ամփոփել՝ առանց տեքստը պատճենելու։' },
  { es: 'Sé identificar la idea principal.', hy: 'Կարողանում եմ գտնել հիմնական գաղափարը։' },
  { es: 'Distingo la literatura culta y popular.', hy: 'Տարբերում եմ հեղինակային և ժողովրդական գրականությունը։' },
  { es: 'Sé identificar los géneros literarios.', hy: 'Կարողանում եմ որոշել գրական ժանրերը։' },
  { es: 'Distingo el sentido literal y figurado.', hy: 'Տարբերում եմ ուղիղ և փոխաբերական իմաստները։' },
  { es: 'Reconozco las figuras literarias.', hy: 'Ճանաչում եմ գեղարվեստական արտահայտչամիջոցները։' },
  { es: 'Sé justificar una respuesta con «porque».', hy: 'Կարողանում եմ հիմնավորել պատասխանը «porque» բառով։' },
  { es: 'Sé buscar ejemplos en el texto.', hy: 'Կարողանում եմ տեքստում օրինակներ գտնել։' },
  { es: 'Sé revisar la gramática y la ortografía.', hy: 'Կարողանում եմ ստուգել քերականությունն ու ուղղագրությունը։' },
];
