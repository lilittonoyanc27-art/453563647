export interface BilingualPair {
  es: string;
  hy: string;
}

export interface ReadingParagraph3 {
  num: number;
  es: string;
  hy: string;
  highlight?: string;
}

export interface InteractiveQuizQuestion {
  num: number;
  sentenceEs: string;
  sentenceHy: string;
  options: string[];
  correctIndex: number;
  explanationEs: string;
  explanationHy: string;
}

export const COURSE3_INTRO = {
  titleEs: 'Preparación para el examen de Lengua – 1.º ESO',
  titleHy: 'Իսպաներենի և գրականության քննության նախապատրաստում',
  descEs:
    'Analizaremos un relato entrañable para 1.º ESO siguiendo el modelo oficial del examen. Prestaremos especial atención a cómo redactar un resumen de forma autónoma, construir bien las frases, identificar el género literario y reconocer las figuras literarias.',
  descHy:
    'Կվերլուծենք 7-րդ դասարանի (1.º ESO) բարի պատմվածք՝ քննության պաշտոնական նմուշով։ Հատուկ ուշադրություն կդարձնենք այն բանին, թե ինչպես ինքնուրույն կազմել ամփոփում (resumen), ճիշտ կառուցել նախադասությունները, որոշել գրական ժանրը և գտնել գեղարվեստական միջոցները։',
};

export const GARDEN_TEXT = {
  titleEs: 'El pequeño jardín de la esperanza',
  titleHy: 'Հույսի փոքրիկ այգին',
  paragraphs: [
    {
      num: 1,
      es: 'Cada mañana, antes de ir al instituto, Daniel pasaba por delante de una pequeña casa donde vivía una anciana llamada Elena. Durante muchos años, su jardín había estado lleno de flores, pero últimamente nadie cuidaba de él.',
      hy: 'Ամեն առավոտ, դպրոց գնալուց առաջ, Դանիելն անցնում էր մի փոքրիկ տան մոտով, որտեղ ապրում էր Ելենա անունով տարեց մի կին։ Երկար տարիներ նրա այգին լի էր ծաղիկներով, սակայն վերջին շրջանում ոչ ոք չէր խնամում այն։',
    },
    {
      num: 2,
      es: 'Una fría tarde de noviembre, Daniel vio a Elena sentada junto a la ventana. Su rostro parecía triste y sus ojos habían perdido el brillo de otros tiempos. El muchacho decidió acercarse y preguntarle si necesitaba ayuda.',
      hy: 'Նոյեմբերյան մի ցուրտ օր՝ կեսօրից հետո, Դանիելը տեսավ Ելենային պատուհանի մոտ նստած։ Նրա դեմքը տխուր էր թվում, իսկ աչքերը կորցրել էին նախկին փայլը։ Տղան որոշեց մոտենալ և հարցնել, թե արդյոք նա օգնության կարիք ունի։',
    },
    {
      num: 3,
      es: 'Elena le explicó que ya no tenía fuerzas para cuidar de las plantas. Aquel jardín era muy especial para ella, porque le recordaba los momentos felices de su juventud.',
      hy: 'Ելենան բացատրեց նրան, որ այլևս ուժ չունի բույսերը խնամելու համար։ Այդ այգին շատ առանձնահատուկ էր նրա համար, քանի որ հիշեցնում էր երիտասարդության երջանիկ պահերը։',
    },
    {
      num: 4,
      es: 'Al día siguiente, Daniel llegó acompañado de sus amigos. Trajeron herramientas, semillas y varias macetas. Durante toda la tarde limpiaron el jardín, plantaron flores y recogieron las hojas secas.',
      hy: 'Հաջորդ օրը Դանիելը եկավ իր ընկերների հետ։ Նրանք բերեցին գործիքներ, սերմեր և մի քանի ծաղկամաններ։ Ամբողջ կեսօրին նրանք մաքրեցին այգին, ծաղիկներ տնկեցին և հավաքեցին չորացած տերևները։',
    },
    {
      num: 5,
      es: 'Mientras trabajaban, el viento cantaba entre los árboles. Elena observaba a los jóvenes desde su ventana y sonreía emocionada.',
      hy: 'Մինչ նրանք աշխատում էին, քամին երգում էր ծառերի միջով։ Ելենան պատուհանից հետևում էր երիտասարդներին և հուզված ժպտում։',
      highlight: 'el viento cantaba entre los árboles',
    },
    {
      num: 6,
      es: 'Cuando terminaron, la anciana salió de casa. Al ver las flores, abrazó a Daniel y le dio las gracias.',
      hy: 'Երբ նրանք ավարտեցին աշխատանքը, տարեց կինը դուրս եկավ տնից։ Ծաղիկները տեսնելով՝ նա գրկեց Դանիելին և շնորհակալություն հայտնեց նրան։',
    },
    {
      num: 7,
      es: '—No solo habéis recuperado mi jardín, sino también mi alegría —dijo Elena.',
      hy: '— Դուք վերականգնեցիք ոչ միայն իմ այգին, այլև իմ ուրախությունը,— ասաց Ելենան։',
    },
    {
      num: 8,
      es: 'En aquel momento, Daniel comprendió que la bondad era una luz capaz de iluminar los días más oscuros.',
      hy: 'Այդ պահին Դանիելը հասկացավ, որ բարությունը լույս է, որը կարող է լուսավորել ամենամութ օրերը։',
      highlight: 'la bondad era una luz capaz de iluminar los días más oscuros',
    },
    {
      num: 9,
      es: 'Desde entonces, los jóvenes visitaban a Elena cada semana. Compartían historias, cuidaban las plantas y disfrutaban de su compañía. Daniel nunca olvidó que un pequeño gesto podía transformar la vida de otra persona.',
      hy: 'Այդ օրվանից երիտասարդներն ամեն շաբաթ այցելում էին Ելենային։ Նրանք պատմություններ էին պատմում, խնամում բույսերը և ուրախությամբ ժամանակ անցկացնում նրա հետ։ Դանիելը երբեք չմոռացավ, որ մի փոքրիկ բարի արարքը կարող է փոխել մեկ ուրիշի կյանքը։',
    },
  ] as ReadingParagraph3[],
};

export const GARDEN_VOCABULARY: BilingualPair[] = [
  { es: 'La anciana', hy: 'Տարեց կինը' },
  { es: 'Cuidar', hy: 'Խնամել' },
  { es: 'El brillo', hy: 'Փայլ' },
  { es: 'Acercarse', hy: 'Մոտենալ' },
  { es: 'Las herramientas', hy: 'Գործիքներ' },
  { es: 'Las semillas', hy: 'Սերմեր' },
  { es: 'La maceta', hy: 'Ծաղկաման' },
  { es: 'Las hojas secas', hy: 'Չորացած տերևներ' },
  { es: 'Emocionado', hy: 'Հուզված' },
  { es: 'Recuperar', hy: 'Վերականգնել' },
  { es: 'La bondad', hy: 'Բարություն' },
  { es: 'Iluminar', hy: 'Լուսավորել' },
  { es: 'El gesto', hy: 'Ժեստ, արարք' },
  { es: 'Transformar', hy: 'Փոխել, վերափոխել' },
];

export const RESUMEN_PASO2_QA = [
  {
    qEs: '¿Quién?',
    qHy: 'Ո՞վ',
    aEs: 'Daniel y Elena.',
    aHy: 'Դանիելը և Ելենան։',
  },
  {
    qEs: '¿Dónde?',
    qHy: 'Որտե՞ղ',
    aEs: 'En el jardín de Elena.',
    aHy: 'Ելենայի այգում։',
  },
  {
    qEs: '¿Cuándo?',
    qHy: 'Ե՞րբ',
    aEs: 'En noviembre.',
    aHy: 'Նոյեմբերին։',
  },
  {
    qEs: '¿Qué sucede?',
    qHy: 'Ի՞նչ է տեղի ունենում։',
    aEs: 'Elena no puede cuidar de su jardín.',
    aHy: 'Ելենան չի կարող խնամել իր այգին։',
  },
  {
    qEs: '¿Qué hace el protagonista?',
    qHy: 'Ի՞նչ է անում գլխավոր հերոսը։',
    aEs: 'Ayuda a Elena con sus amigos.',
    aHy: 'Ընկերների հետ օգնում է Ելենային։',
  },
  {
    qEs: '¿Cómo termina?',
    qHy: 'Ինչպե՞ս է ավարտվում։',
    aEs: 'Elena recupera su alegría.',
    aHy: 'Ելենան կրկին ուրախանում է։',
  },
  {
    qEs: '¿Qué aprende?',
    qHy: 'Ի՞նչ է նա սովորում։',
    aEs: 'Que un pequeño gesto puede cambiar una vida.',
    aHy: 'Որ մի փոքրիկ արարքը կարող է փոխել մարդու կյանքը։',
  },
];

export const RESUMEN_PASO3_PARTS = [
  {
    num: 1,
    titleEs: 'Planteamiento',
    titleHy: 'Սկիզբ',
    es: 'Daniel descubre que Elena está triste y no puede cuidar de su jardín.',
    hy: 'Դանիելը հասկանում է, որ Ելենան տխուր է և չի կարող խնամել իր այգին։',
  },
  {
    num: 2,
    titleEs: 'Nudo',
    titleHy: 'Դեպքերի զարգացում',
    es: 'Daniel y sus amigos deciden ayudarla y recuperar el jardín.',
    hy: 'Դանիելն ու իր ընկերները որոշում են օգնել նրան և վերականգնել այգին։',
  },
  {
    num: 3,
    titleEs: 'Desenlace',
    titleHy: 'Հանգուցալուծում',
    es: 'Elena recupera su alegría y Daniel comprende la importancia de la bondad.',
    hy: 'Ելենան վերագտնում է իր ուրախությունը, իսկ Դանիելը հասկանում է բարության կարևորությունը։',
  },
];

export const RESUMEN_PASO4_TABLE = [
  {
    impEs: 'Elena no puede cuidar del jardín.',
    impHy: 'Ելենան չի կարող խնամել այգին։',
    secEs: 'Era una tarde fría de noviembre.',
    secHy: 'Նոյեմբերյան ցուրտ կեսօր էր։',
  },
  {
    impEs: 'Daniel decide ayudarla.',
    impHy: 'Դանիելը որոշում է օգնել նրան։',
    secEs: 'Trajeron varias macetas.',
    secHy: 'Բերեցին մի քանի ծաղկամաններ։',
  },
  {
    impEs: 'Sus amigos colaboran con él.',
    impHy: 'Նրա ընկերները համագործակցում են նրա հետ։',
    secEs: 'Recogieron las hojas secas.',
    secHy: 'Հավաքեցին չորացած տերևները։',
  },
  {
    impEs: 'Elena recupera su alegría.',
    impHy: 'Ելենան վերագտնում է իր ուրախությունը։',
    secEs: 'Elena estaba junto a la ventana.',
    secHy: 'Ելենան պատուհանի մոտ էր։',
  },
];

export const RESUMEN_PASO5_STARTERS: BilingualPair[] = [
  { es: 'El texto trata de...', hy: 'Տեքստը պատմում է ... մասին։' },
  { es: 'El texto cuenta la historia de...', hy: 'Տեքստը պատմում է ... պատմությունը։' },
  { es: 'La historia narra...', hy: 'Պատմությունը ներկայացնում է...' },
  { es: 'El protagonista del texto es...', hy: 'Տեքստի գլխավոր հերոսն է...' },
  { es: 'En este texto se narra cómo...', hy: 'Այս տեքստում պատմվում է, թե ինչպես...' },
  { es: 'La historia comienza cuando...', hy: 'Պատմությունը սկսվում է այն ժամանակ, երբ...' },
];

export const RESUMEN_PASO6_CONNECTORS: BilingualPair[] = [
  { es: 'Al principio', hy: 'Սկզբում' },
  { es: 'Primero', hy: 'Նախ' },
  { es: 'Después', hy: 'Հետո' },
  { es: 'A continuación', hy: 'Այնուհետև' },
  { es: 'Más tarde', hy: 'Ավելի ուշ' },
  { es: 'Sin embargo', hy: 'Սակայն' },
  { es: 'Por eso', hy: 'Այդ պատճառով' },
  { es: 'Gracias a ello', hy: 'Դրա շնորհիվ' },
  { es: 'Finalmente', hy: 'Ի վերջո' },
  { es: 'Desde entonces', hy: 'Այդ օրվանից' },
];

export const RESUMEN_PASO7_OWN_WORDS = [
  {
    origEs: 'Elena ya no tenía fuerzas para cuidar de las plantas.',
    origHy: 'Ելենան այլևս ուժ չուներ բույսերը խնամելու համար։',
    ownEs: 'Elena no podía cuidar de su jardín.',
    ownHy: 'Ելենան չէր կարող խնամել իր այգին։',
  },
  {
    origEs: 'Daniel llegó acompañado de sus amigos.',
    origHy: 'Դանիելը եկավ իր ընկերների ուղեկցությամբ։',
    ownEs: 'Daniel fue con sus amigos.',
    ownHy: 'Դանիելը գնաց իր ընկերների հետ։',
  },
  {
    origEs: 'La anciana salió de casa y abrazó a Daniel.',
    origHy: 'Տարեց կինը դուրս եկավ տնից և գրկեց Դանիելին։',
    ownEs: 'Elena agradeció su ayuda.',
    ownHy: 'Ելենան շնորհակալություն հայտնեց նրա օգնության համար։',
  },
  {
    origEs: 'Un pequeño gesto podía transformar la vida de otra persona.',
    origHy: 'Մի փոքրիկ արարք կարող էր վերափոխել մեկ ուրիշի կյանքը։',
    ownEs: 'Ayudar a los demás puede cambiar sus vidas.',
    ownHy: 'Ուրիշներին օգնելը կարող է փոխել նրանց կյանքը։',
  },
];

export const RESUMEN_PASO8_AVOID = [
  {
    wrongEs: 'Me gusta mucho este texto.',
    wrongHy: 'Ինձ շատ է դուր գալիս այս տեքստը։',
    rightEs: 'El texto trata de la bondad.',
    rightHy: 'Տեքստը պատմում է բարության մասին։',
  },
  {
    wrongEs: 'Creo que Daniel es muy bueno.',
    wrongHy: 'Կարծում եմ՝ Դանիելը շատ բարի է։',
    rightEs: 'Daniel ayuda a una anciana.',
    rightHy: 'Դանիելը օգնում է տարեց մի կնոջ։',
  },
  {
    wrongEs: 'Copiar párrafos completos.',
    wrongHy: 'Արտագրել ամբողջական պարբերություններ։',
    rightEs: 'Escribir con nuestras propias palabras.',
    rightHy: 'Գրել սեփական բառերով։',
  },
  {
    wrongEs: 'Contar todos los detalles.',
    wrongHy: 'Պատմել բոլոր մանրամասները։',
    rightEs: 'Seleccionar las ideas principales.',
    rightHy: 'Ընտրել հիմնական մտքերը։',
  },
  {
    wrongEs: 'Cambiar de tiempo verbal sin motivo.',
    wrongHy: 'Առանց պատճառի փոխել բայի ժամանակաձևը։',
    rightEs: 'Mantener el mismo tiempo verbal.',
    rightHy: 'Պահպանել նույն ժամանակաձևը։',
  },
  {
    wrongEs: 'Añadir información inventada.',
    wrongHy: 'Ավելացնել հորինված տեղեկություններ։',
    rightEs: 'Respetar la información del texto.',
    rightHy: 'Պահպանել տեքստի տեղեկությունները։',
  },
];

export const EXAM3_CULTA_VS_POPULAR = [
  {
    cultaEs: 'Normalmente tiene un autor conocido.',
    cultaHy: 'Սովորաբար ունի հայտնի հեղինակ։',
    popEs: 'Frecuentemente es anónima.',
    popHy: 'Հաճախ հեղինակն անհայտ է։',
  },
  {
    cultaEs: 'Se transmite principalmente por escrito.',
    cultaHy: 'Հիմնականում փոխանցվում է գրավոր։',
    popEs: 'Tradicionalmente se transmite de forma oral.',
    popHy: 'Ավանդաբար փոխանցվում է բանավոր։',
  },
  {
    cultaEs: 'Puede utilizar un lenguaje elaborado.',
    cultaHy: 'Կարող է ունենալ մշակված լեզու։',
    popEs: 'Suele emplear un lenguaje sencillo.',
    popHy: 'Հաճախ ունի պարզ լեզու։',
  },
  {
    cultaEs: 'Novelas, cuentos de autor, poemas.',
    cultaHy: 'Վեպեր, հեղինակային պատմվածքներ, բանաստեղծություններ։',
    popEs: 'Leyendas, refranes, canciones tradicionales.',
    popHy: 'Լեգենդներ, առածներ, ժողովրդական երգեր։',
  },
];

export const EXAM3_GENRES_TABLE = [
  {
    es: 'Narrativo',
    hy: 'Պատմողական',
    col3: 'Un narrador cuenta acontecimientos protagonizados por personajes.',
    col3Hy: 'Պատմողը ներկայացնում է հերոսների հետ տեղի ունեցած դեպքերը։',
  },
  {
    es: 'Lírico',
    hy: 'Քնարական',
    col3: 'Expresa sentimientos y emociones, frecuentemente en verso.',
    col3Hy: 'Արտահայտում է զգացմունքներ և հույզեր, հաճախ չափածո ձևով։',
  },
  {
    es: 'Dramático',
    hy: 'Դրամատիկական',
    col3: 'Está destinado a la representación teatral. Predominan los diálogos.',
    col3Hy: 'Նախատեսված է բեմադրության համար։ Գերակշռում են երկխոսությունները։',
  },
];

export const EXAM3_NARRATIVE_ELEMENTS = [
  {
    es: 'Narrador',
    hy: 'Պատմող',
    col3: 'Narrador en tercera persona.',
    col3Hy: 'Երրորդ դեմքով պատմող։',
  },
  {
    es: 'Protagonista',
    hy: 'Գլխավոր հերոս',
    col3: 'Daniel.',
    col3Hy: 'Դանիել։',
  },
  {
    es: 'Personajes secundarios',
    hy: 'Երկրորդական հերոսներ',
    col3: 'Elena y los amigos de Daniel.',
    col3Hy: 'Ելենան և Դանիելի ընկերները։',
  },
  {
    es: 'Espacio',
    hy: 'Վայր',
    col3: 'La casa y el jardín de Elena.',
    col3Hy: 'Ելենայի տունը և այգին։',
  },
  {
    es: 'Tiempo',
    hy: 'Ժամանակ',
    col3: 'Noviembre.',
    col3Hy: 'Նոյեմբեր։',
  },
  {
    es: 'Acción',
    hy: 'Գործողություն',
    col3: 'Los jóvenes ayudan a Elena.',
    col3Hy: 'Երիտասարդները օգնում են Ելենային։',
  },
];

export const GARDEN_FIGURES_15 = [
  {
    es: 'Metáfora',
    hy: 'Փոխաբերություն. մի երևույթը նույնացվում է մեկ ուրիշի հետ։',
    col3: 'Tus ojos son estrellas.',
    col3Hy: 'Քո աչքերը աստղեր են։',
  },
  {
    es: 'Símil',
    hy: 'Համեմատություն՝ «como» և նման բառերով։',
    col3: 'Tus ojos brillan como estrellas.',
    col3Hy: 'Քո աչքերը փայլում են աստղերի պես։',
  },
  {
    es: 'Personificación',
    hy: 'Անձնավորում. առարկաներին կամ բնության երևույթներին տրվում են մարդկային հատկանիշներ։',
    col3: 'El sol me sonrió.',
    col3Hy: 'Արևը ժպտաց ինձ։',
  },
  {
    es: 'Hipérbole',
    hy: 'Չափազանցություն։',
    col3: 'Te he llamado mil veces.',
    col3Hy: 'Քեզ հազար անգամ եմ զանգել։',
  },
  {
    es: 'Anáfora',
    hy: 'Հաջորդական արտահայտությունների սկզբում բառերի կրկնություն։',
    col3: 'Quiero reír, quiero soñar, quiero vivir.',
    col3Hy: 'Ուզում եմ ծիծաղել, ուզում եմ երազել, ուզում եմ ապրել։',
  },
  {
    es: 'Polisíndeton',
    hy: 'Շաղկապների դիտավորյալ կրկնություն։',
    col3: 'Y canta, y ríe, y baila.',
    col3Hy: 'Եվ երգում է, և ծիծաղում է, և պարում է։',
  },
  {
    es: 'Asíndeton',
    hy: 'Շաղկապների դիտավորյալ բացակայություն։',
    col3: 'Llegué, vi, vencí.',
    col3Hy: 'Եկա, տեսա, հաղթեցի։',
  },
  {
    es: 'Antítesis',
    hy: 'Հակադիր գաղափարների համադրում։',
    col3: 'Es tan corto el amor y tan largo el olvido.',
    col3Hy: 'Այնքան կարճ է սերը և այնքան երկար՝ մոռացումը։',
  },
  {
    es: 'Paradoja',
    hy: 'Առերևույթ հակասական միտք, որն ունի իմաստ։',
    col3: 'Cuanto más sé, menos sé.',
    col3Hy: 'Որքան շատ գիտեմ, այնքան քիչ գիտեմ։',
  },
  {
    es: 'Hipérbaton',
    hy: 'Բառերի սովորական դասավորության փոփոխություն։',
    col3: 'Del jardín las flores recogí.',
    col3Hy: 'Այգուց ծաղիկները հավաքեցի։',
  },
  {
    es: 'Pleonasmo',
    hy: 'Ավելորդ բառի կիրառություն՝ միտքն ընդգծելու համար։',
    col3: 'Lo vi con mis propios ojos.',
    col3Hy: 'Ես դա տեսա իմ սեփական աչքերով։',
  },
  {
    es: 'Sinestesia',
    hy: 'Տարբեր զգայարանների զգացողությունների միավորում։',
    col3: 'Una voz dulce.',
    col3Hy: 'Քաղցր ձայն։',
  },
  {
    es: 'Aliteración',
    hy: 'Նույն կամ նման հնչյունների կրկնություն։',
    col3: 'Sus suaves susurros sonaban.',
    col3Hy: 'Նրա մեղմ շշուկները հնչում էին։',
  },
  {
    es: 'Paronomasia',
    hy: 'Նման հնչողությամբ, բայց տարբեր իմաստով բառերի օգտագործում։',
    col3: 'El que parte y reparte.',
    col3Hy: 'Ով բաժանում է և վերաբաժանում։',
  },
  {
    es: 'Epíteto',
    hy: 'Առարկայի բնորոշ հատկանիշն ընդգծող մակդիր։',
    col3: 'La blanca nieve.',
    col3Hy: 'Սպիտակ ձյունը։',
  },
];

export const GARDEN_EXAM_EXERCISES = [
  {
    num: 1,
    sentenceEs: 'Las flores sonreían al recibir la luz del sol.',
    sentenceHy: 'Ծաղիկները ժպտում էին՝ ստանալով արևի լույսը։',
    answerEs: 'Personificación. Porque se atribuye a las flores una acción humana: sonreír.',
    answerHy: 'Անձնավորում (Personificación)։ Քանի որ ծաղիկներին վերագրվում է մարդկային գործողություն՝ ժպտալը։',
  },
  {
    num: 2,
    sentenceEs: 'Lo vi con mis propios ojos.',
    sentenceHy: 'Ես դա տեսա իմ սեփական աչքերով։',
    answerEs:
      'Pleonasmo. Porque «con mis propios ojos» expresa de manera redundante una información que ya está incluida en el verbo «ver».',
    answerHy:
      'Պլեոնազմ (Pleonasmo)։ Քանի որ «սեփական աչքերով» արտահայտությունը կրկնում է այն միտքը, որն արդեն արտահայտված է «տեսնել» բայով։',
  },
  {
    num: 3,
    sentenceEs: 'Te he esperado durante mil años.',
    sentenceHy: 'Ես քեզ հազար տարի եմ սպասել։',
    answerEs: 'Hipérbole. Porque se exagera el tiempo de espera.',
    answerHy: 'Չափազանցություն (Hipérbole)։ Քանի որ սպասելու ժամանակը չափազանցված է։',
  },
  {
    num: 4,
    sentenceEs: 'Y reía, y cantaba, y saltaba, y bailaba.',
    sentenceHy: 'Եվ ծիծաղում էր, և երգում էր, և թռչկոտում էր, և պարում էր։',
    answerEs:
      'Polisíndeton. Porque se repite innecesariamente la conjunción «y» para dar expresividad a la frase.',
    answerHy:
      'Բազմաշաղկապություն (Polisíndeton)։ Քանի որ «y» շաղկապը դիտավորյալ կրկնվում է՝ նախադասությունն ավելի արտահայտիչ դարձնելու համար։',
  },
  {
    num: 5,
    sentenceEs: 'Cuanto más aprendo, menos sé.',
    sentenceHy: 'Որքան շատ եմ սովորում, այնքան քիչ գիտեմ։',
    answerEs:
      'Paradoja. Porque presenta una aparente contradicción: aprender más nos permite descubrir cuánto desconocemos.',
    answerHy:
      'Պարադոքս (Paradoja)։ Քանի որ արտահայտությունն ունի առերևույթ հակասություն։ Որքան շատ ենք սովորում, այնքան ավելի ենք հասկանում, թե որքան բան չգիտենք։',
  },
  {
    num: 6,
    sentenceEs: 'De mi pequeño jardín las flores recogí.',
    sentenceHy: 'Իմ փոքրիկ այգուց ծաղիկները հավաքեցի։',
    answerEs:
      'Hipérbaton. Porque se altera el orden habitual de las palabras. Orden habitual: «Recogí las flores de mi pequeño jardín».',
    answerHy:
      'Շրջադասություն (Hipérbaton)։ Քանի որ փոխվել է նախադասության բառերի սովորական դասավորությունը («Recogí las flores de mi pequeño jardín»)։',
  },
];

export const GARDEN_INTERACTIVE_QUIZ: InteractiveQuizQuestion[] = [
  {
    num: 1,
    sentenceEs: 'Sus palabras eran música para mis oídos.',
    sentenceHy: 'Նրա խոսքերն իմ ականջների համար երաժշտություն էին։',
    options: ['Hipérbole', 'Metáfora', 'Anáfora', 'Hipérbaton'],
    correctIndex: 1,
    explanationEs:
      'Es una metáfora porque se identifican sus palabras con la música sin utilizar la palabra «como».',
    explanationHy:
      'Սա փոխաբերություն է (metáfora), քանի որ նրա խոսքերը նույնացվում են երաժշտության հետ՝ առանց «como» բառի։',
  },
  {
    num: 2,
    sentenceEs: 'El viento susurraba secretos entre las hojas del jardín.',
    sentenceHy: 'Քամին գաղտնիքներ էր շշնջում այգու տերևների միջով։',
    options: ['Personificación', 'Pleonasmo', 'Asíndeton', 'Epíteto'],
    correctIndex: 0,
    explanationEs:
      'Es una personificación porque se atribuye al viento una acción humana: susurrar secretos.',
    explanationHy:
      'Սա անձնավորում է (personificación), քանի որ քամուն վերագրվում է մարդկային գործողություն՝ գաղտնիքներ շշնջալը։',
  },
  {
    num: 3,
    sentenceEs: 'Lloró un río de lágrimas al despedirse.',
    sentenceHy: 'Հրաժեշտ տալիս նա արցունքների գետ թափեց։',
    options: ['Símil', 'Hipérbole', 'Antítesis', 'Sinestesia'],
    correctIndex: 1,
    explanationEs:
      'Es una hipérbole porque exagera la cantidad de lágrimas para intensificar la emoción.',
    explanationHy:
      'Սա չափազանցություն է (hipérbole), քանի որ արցունքների քանակը չափազանցված է՝ հույզը ուժեղացնելու համար։',
  },
  {
    num: 4,
    sentenceEs: 'Sus ojos brillaban como dos estrellas en la noche.',
    sentenceHy: 'Նրա աչքերը փայլում էին ինչպես երկու աստղ գիշերվա մեջ։',
    options: ['Metáfora', 'Paradoja', 'Símil', 'Aliteración'],
    correctIndex: 2,
    explanationEs:
      'Es un símil (comparación) porque compara sus ojos con dos estrellas utilizando la palabra «como».',
    explanationHy:
      'Սա համեմատություն է (símil), քանի որ աչքերը համեմատվում են աստղերի հետ՝ «como» (ինչպես) բառի օգնությամբ։',
  },
  {
    num: 5,
    sentenceEs: 'Quiero plantar flores, quiero ayudar a Elena, quiero verla feliz.',
    sentenceHy: 'Ուզում եմ ծաղիկներ տնկել, ուզում եմ օգնել Ելենային, ուզում եմ նրան երջանիկ տեսնել։',
    options: ['Anáfora', 'Hipérbaton', 'Epíteto', 'Paronomasia'],
    correctIndex: 0,
    explanationEs:
      'Es una anáfora porque se repite la palabra «quiero» al comienzo de varias frases seguidas.',
    explanationHy:
      'Սա հանգակրկնություն է (anáfora), քանի որ «quiero» բառը կրկնվում է հաջորդական արտահայտությունների սկզբում։',
  },
  {
    num: 6,
    sentenceEs: 'Y limpiaron, y plantaron, y regaron, y sonrieron.',
    sentenceHy: 'Եվ մաքրեցին, և տնկեցին, և ջրեցին, և ժպտացին։',
    options: ['Asíndeton', 'Polisíndeton', 'Pleonasmo', 'Sinestesia'],
    correctIndex: 1,
    explanationEs:
      'Es un polisíndeton porque se repite deliberadamente la conjunción «y» para dar ritmo y fuerza.',
    explanationHy:
      'Սա բազմաշաղկապություն է (polisíndeton), քանի որ «y» շաղկապը դիտավորյալ կրկնվում է՝ ռիթմ և ուժ հաղորդելու համար։',
  },
  {
    num: 7,
    sentenceEs: 'Corrí, llegué, ayudé, sonreí.',
    sentenceHy: 'Վազեցի, հասա, օգնեցի, ժպտացի։',
    options: ['Polisíndeton', 'Asíndeton', 'Paradoja', 'Hipérbole'],
    correctIndex: 1,
    explanationEs:
      'Es un asíndeton porque se omiten deliberadamente las conjunciones para dar rapidez a la acción.',
    explanationHy:
      'Սա անշաղկապություն է (asíndeton), քանի որ շաղկապները դիտավորյալ բաց են թողնվել՝ գործողությանն արագություն հաղորդելու համար։',
  },
  {
    num: 8,
    sentenceEs: 'La luz de la bondad venció a la oscuridad de la tristeza.',
    sentenceHy: 'Բարության լույսը հաղթեց տխրության խավարին։',
    options: ['Antítesis', 'Aliteración', 'Epíteto', 'Pleonasmo'],
    correctIndex: 0,
    explanationEs:
      'Es una antítesis porque contrapone dos ideas opuestas: la luz frente a la oscuridad.',
    explanationHy:
      'Սա հակադրություն է (antítesis), քանի որ համադրվում են երկու հակադիր գաղափարներ՝ լույս և խավար։',
  },
  {
    num: 9,
    sentenceEs: 'En el silencioso jardín las flores crecían.',
    sentenceHy: 'Լուռ այգում ծաղիկներն աճում էին։',
    options: ['Símil', 'Hipérbaton', 'Anáfora', 'Paronomasia'],
    correctIndex: 1,
    explanationEs:
      'Es un hipérbaton porque altera el orden habitual de la oración («Las flores crecían en el jardín silencioso»).',
    explanationHy:
      'Սա շրջադասություն է (hipérbaton), քանի որ փոխվել է նախադասության բառերի սովորական դասավորությունը։',
  },
  {
    num: 10,
    sentenceEs: 'Subió arriba para ver el jardín desde la ventana.',
    sentenceHy: 'Նա բարձրացավ վերև՝ պատուհանից այգին տեսնելու համար։',
    options: ['Sinestesia', 'Metáfora', 'Pleonasmo', 'Personificación'],
    correctIndex: 2,
    explanationEs:
      'Es un pleonasmo porque la palabra «arriba» repite una idea que ya está contenida en el verbo «subir».',
    explanationHy:
      'Սա պլեոնազմ է (pleonasmo), քանի որ «վերև» (arriba) բառը կրկնում է «բարձրանալ» (subir) բայի իմաստը։',
  },
];

export const GARDEN_MEMORIZE_PHRASES: BilingualPair[] = [
  { es: 'El texto trata de...', hy: 'Տեքստը պատմում է ... մասին։' },
  { es: 'La idea principal del texto es...', hy: 'Տեքստի հիմնական գաղափարն է...' },
  { es: 'El protagonista de la historia es...', hy: 'Պատմության գլխավոր հերոսն է...' },
  { es: 'El autor quiere transmitir...', hy: 'Հեղինակը ցանկանում է փոխանցել...' },
  { es: 'Esta expresión significa que...', hy: 'Այս արտահայտությունը նշանակում է, որ...' },
  { es: 'Con esta expresión el autor quiere decir que...', hy: 'Այս արտահայտությամբ հեղինակը ցանկանում է ասել, որ...' },
  { es: 'Se trata de una metáfora porque...', hy: 'Սա փոխաբերություն է, քանի որ...' },
  { es: 'Podemos encontrar un ejemplo en el texto.', hy: 'Տեքստում կարող ենք գտնել օրինակ։' },
  { es: 'El texto pertenece al género narrativo porque...', hy: 'Տեքստը պատկանում է պատմողական ժանրին, քանի որ...' },
  { es: 'El narrador cuenta una historia.', hy: 'Պատմողը ներկայացնում է պատմություն։' },
  { es: 'El texto presenta un lenguaje literario.', hy: 'Տեքստում օգտագործվում է գեղարվեստական լեզու։' },
  { es: 'Se utilizan figuras literarias.', hy: 'Օգտագործվում են գեղարվեստական միջոցներ։' },
  { es: 'Se atribuyen características humanas a un objeto.', hy: 'Առարկային վերագրվում են մարդկային հատկանիշներ։' },
  { es: 'Se altera el orden habitual de las palabras.', hy: 'Փոխվում է բառերի սովորական դասավորությունը։' },
  { es: 'Se exagera la realidad.', hy: 'Իրականությունը չափազանցվում է։' },
  { es: 'Se repite una conjunción.', hy: 'Կրկնվում է շաղկապը։' },
  { es: 'Se comparan dos elementos.', hy: 'Համեմատվում են երկու տարր։' },
  { es: 'Se presentan dos ideas contrarias.', hy: 'Ներկայացվում են երկու հակադիր գաղափարներ։' },
];

export const GARDEN_EVALUATION_ROWS = [
  { es: 'A. Resumen', hy: 'Ամփոփում', col3: '1' },
  { es: 'B. Literatura culta o popular', hy: 'Գրականության տեսակ', col3: '1' },
  { es: 'C. Explicación de expresiones', hy: 'Արտահայտությունների բացատրություն', col3: '1' },
  { es: 'D. Identificación y justificación de figuras literarias', hy: 'Գեղարվեստական միջոցներ', col3: '1' },
  { es: 'E. Género literario', hy: 'Գրական ժանր', col3: '1' },
  { es: 'F. Lenguaje literario', hy: 'Գեղարվեստական լեզու', col3: '1' },
  { es: 'Ejercicio 2. Figuras literarias', hy: 'Գեղարվեստական միջոցների որոշում', col3: '3' },
  { es: 'Total visible', hy: 'Ընդհանուր', col3: '9' },
];
