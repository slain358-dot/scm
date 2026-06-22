(() => {
  "use strict";

  const MONTHS = [
    { key: "2025-09", month: 8, year: 2025, labels: { ru: "Сентябрь", kz: "Қыркүйек", en: "September" } },
    { key: "2025-10", month: 9, year: 2025, labels: { ru: "Октябрь", kz: "Қазан", en: "October" } },
    { key: "2025-11", month: 10, year: 2025, labels: { ru: "Ноябрь", kz: "Қараша", en: "November" } },
    { key: "2025-12", month: 11, year: 2025, labels: { ru: "Декабрь", kz: "Желтоқсан", en: "December" } },
    { key: "2026-01", month: 0, year: 2026, labels: { ru: "Январь", kz: "Қаңтар", en: "January" } },
    { key: "2026-02", month: 1, year: 2026, labels: { ru: "Февраль", kz: "Ақпан", en: "February" } },
    { key: "2026-03", month: 2, year: 2026, labels: { ru: "Март", kz: "Наурыз", en: "March" } },
    { key: "2026-04", month: 3, year: 2026, labels: { ru: "Апрель", kz: "Сәуір", en: "April" } },
    { key: "2026-05", month: 4, year: 2026, labels: { ru: "Май", kz: "Мамыр", en: "May" } },
    { key: "2026-06", month: 5, year: 2026, labels: { ru: "Июнь", kz: "Маусым", en: "June" } },
  ];

  const KZ_HOLIDAYS = {
    "2025-10-25": { ru: "День Республики", kz: "Республика күні", en: "Republic Day" },
    "2025-10-27": { ru: "Перенесенный выходной", kz: "Ауыстырылған демалыс күні", en: "Observed day off" },
    "2025-12-16": { ru: "День Независимости", kz: "Тәуелсіздік күні", en: "Independence Day" },
    "2026-01-01": { ru: "Новый год", kz: "Жаңа жыл", en: "New Year" },
    "2026-01-02": { ru: "Новый год", kz: "Жаңа жыл", en: "New Year" },
    "2026-01-07": { ru: "Православное Рождество", kz: "Православиелік Рождество", en: "Orthodox Christmas" },
    "2026-03-08": { ru: "Международный женский день", kz: "Халықаралық әйелдер күні", en: "International Women's Day" },
    "2026-03-09": { ru: "Перенесенный выходной", kz: "Ауыстырылған демалыс күні", en: "Observed day off" },
    "2026-03-21": { ru: "Наурыз мейрамы", kz: "Наурыз мейрамы", en: "Nauryz" },
    "2026-03-22": { ru: "Наурыз мейрамы", kz: "Наурыз мейрамы", en: "Nauryz" },
    "2026-03-23": { ru: "Наурыз мейрамы", kz: "Наурыз мейрамы", en: "Nauryz" },
    "2026-03-24": { ru: "Перенесенный выходной", kz: "Ауыстырылған демалыс күні", en: "Observed day off" },
    "2026-03-25": { ru: "Перенесенный выходной", kz: "Ауыстырылған демалыс күні", en: "Observed day off" },
    "2026-05-01": { ru: "Праздник единства народа Казахстана", kz: "Қазақстан халқының бірлігі мерекесі", en: "People's Unity Day" },
    "2026-05-07": { ru: "День защитника Отечества", kz: "Отан қорғаушы күні", en: "Defender of the Fatherland Day" },
    "2026-05-09": { ru: "День Победы", kz: "Жеңіс күні", en: "Victory Day" },
    "2026-05-11": { ru: "Перенесенный выходной", kz: "Ауыстырылған демалыс күні", en: "Observed day off" },
    "2026-05-27": { ru: "Первый день Курбан-айта", kz: "Құрбан айттың бірінші күні", en: "First day of Qurban Ait" },
  };

  const PREVENTION_CATEGORIES = [
    { key: "lateness", labels: { ru: "Систематические опоздания", kz: "Жүйелі кешігу", en: "Repeated lateness" } },
    { key: "language", labels: { ru: "Нарушение норм общения", kz: "Қарым-қатынас нормаларын бұзу", en: "Inappropriate communication" } },
    { key: "uniform", labels: { ru: "Несоблюдение требований к внешнему виду", kz: "Сыртқы келбет талаптарын сақтамау", en: "Dress-code non-compliance" } },
    { key: "rules", labels: { ru: "Несоблюдение правил внутреннего распорядка", kz: "Ішкі тәртіп ережелерін сақтамау", en: "Internal rules non-compliance" } },
    { key: "absence", labels: { ru: "Пропуски без уважительной причины", kz: "Себепсіз сабақ босату", en: "Unexcused absences" } },
    { key: "conflict", labels: { ru: "Конфликтное поведение", kz: "Жанжалды мінез-құлық", en: "Conflict behavior" } },
    { key: "other", labels: { ru: "Другая ситуация", kz: "Басқа жағдай", en: "Other situation" } },
  ];

  const PREVENTION_MEASURES = [
    { key: "conversation", labels: { ru: "Индивидуальная профилактическая беседа", kz: "Жеке профилактикалық әңгіме", en: "Individual preventive conversation" } },
    { key: "representative", labels: { ru: "Встреча с законным представителем", kz: "Заңды өкілмен кездесу", en: "Meeting with legal representative" } },
    { key: "plan", labels: { ru: "Индивидуальный план сопровождения", kz: "Жеке сүйемелдеу жоспары", en: "Individual support plan" } },
    { key: "psychologist", labels: { ru: "Консультация педагога-психолога", kz: "Педагог-психолог кеңесі", en: "Educational psychologist consultation" } },
    { key: "monitoring", labels: { ru: "Контроль посещаемости и опозданий", kz: "Қатысу мен кешігуді бақылау", en: "Attendance and lateness monitoring" } },
    { key: "community", labels: { ru: "Добровольное участие в общественно полезной акции", kz: "Қоғамға пайдалы акцияға ерікті қатысу", en: "Voluntary community activity" } },
    { key: "council", labels: { ru: "Рассмотрение на совете профилактики", kz: "Профилактика кеңесінде қарау", en: "Prevention council review" } },
  ];

  const PREVENTION_STATUSES = [
    { key: "new", labels: { ru: "Новая ситуация", kz: "Жаңа жағдай", en: "New" } },
    { key: "monitoring", labels: { ru: "На контроле", kz: "Бақылауда", en: "Under monitoring" } },
    { key: "improving", labels: { ru: "Есть положительная динамика", kz: "Оң динамика бар", en: "Improving" } },
    { key: "resolved", labels: { ru: "Сопровождение завершено", kz: "Сүйемелдеу аяқталды", en: "Resolved" } },
  ];

  const COPY = {
    ru: {
      journalTitle: "Журнал посещаемости",
      journalSubtitle: "Сводная ведомость посещаемости студентов группы по месяцам.",
      journalHeading: "Сводная ведомость посещаемости студентов",
      journalText: "Отмечайте «+», если студент присутствовал на занятиях, и «−», если отсутствовал. Выходные и праздничные дни определяются календарем Казахстана.",
      academicYear: "2025–2026 учебный год",
      group: "Группа",
      monthSections: "10 ежемесячных разделов",
      students: "Студентов",
      filled: "Учебных отметок",
      present: "Присутствий",
      absent: "Пропусков",
      attendanceRate: "Посещаемость",
      weekend: "Выходной",
      holiday: "Праздничный день",
      day: "День",
      student: "ФИО обучающегося",
      legend: "+ — присутствовал; − — отсутствовал; В — выходной; П — праздничный день. Июнь оставлен незаполненным.",
      yearPlan: "План воспитательной работы на учебный год",
      exportCsv: "Выгрузить CSV",
      print: "Печать",
      demoNotice: "Данные 2НК и социального паспорта заполнены демонстрационными значениями. Перед официальным использованием их необходимо проверить по документам обучающихся.",
      documentsTitle: "Учет контингента и социальные документы",
      documentsSubtitle: "Реестр обучающихся, форма 2НК и социальный паспорт группы.",
      registry: "Реестр обучающихся",
      registryText: "Карточки, сортировка, добавление и выгрузка списка обучающихся.",
      nk2: "Форма 2НК",
      nk2Text: "Сведения об обучающихся, законных представителях и месте проживания.",
      socialPassport: "Социальный паспорт",
      socialPassportText: "Социальный состав группы.",
      nk2Heading: "Сведения по форме 2НК",
      nk2Subtitle: "Группа ИС22-4Б · 2025–2026 учебный год",
      birthDate: "Дата рождения",
      iin: "ИИН",
      representatives: "Сведения о законных представителях и месте работы",
      arrivedFrom: "Откуда прибыл",
      address: "Адрес проживания",
      studentPhone: "Телефон обучающегося",
      representativePhone: "Телефон законного представителя",
      socialHeading: "Социальный паспорт группы",
      curator: "Куратор",
      totalStudents: "Общее количество обучающихся",
      male: "Юношей",
      female: "Девушек",
      clubs: "Посещают кружки и секции",
      activists: "Студенческий актив",
      nonresident: "Прибыли из другого населенного пункта",
      dormitory: "Проживают в общежитии",
      renting: "Проживают в арендованном жилье",
      nationality: "Преобладающая национальность",
      incompleteFamily: "Обучающиеся из неполных семей",
      asp: "Обучающиеся из семей — получателей адресной социальной помощи",
      difficult: "Семьи, находящиеся в трудной жизненной ситуации",
      lowIncome: "Обучающиеся из малообеспеченных семей (при наличии подтверждающих документов)",
      largeFamily: "Обучающиеся из многодетных семей",
      parentalCare: "Обучающиеся, оставшиеся без попечения родителей",
      attention: "Обучающиеся, требующие особого педагогического внимания",
      specialNeeds: "Обучающиеся с инвалидностью или особыми образовательными потребностями",
      fullList: "Полный список группы",
      representative: "Законный представитель",
      note: "Основание / примечание",
      none: "Сведения отсутствуют",
      demoData: "Демонстрационные данные",
      birthDay: "День",
      birthMonth: "Месяц",
      birthYear: "Год",
      preventionNav: "Профилактическая работа",
      preventionTitle: "Профилактическая работа со студентами",
      preventionSubtitle: "Учет ситуаций, принятых мер и результатов индивидуального сопровождения.",
      preventionKicker: "Индивидуальное сопровождение",
      preventionAdd: "Добавить ситуацию",
      preventionExport: "Выгрузить CSV",
      preventionTotal: "Всего ситуаций",
      preventionActive: "На сопровождении",
      preventionResolved: "Завершено",
      preventionStudents: "Студентов в работе",
      preventionSearch: "Поиск по студенту или описанию",
      preventionAllCategories: "Все категории",
      preventionAllStatuses: "Все статусы",
      preventionStudent: "Обучающийся",
      preventionCategory: "Ситуация",
      preventionDescription: "Описание наблюдаемой ситуации",
      preventionOccurrences: "Количество случаев",
      preventionMeasure: "Принятая мера",
      preventionStatus: "Статус сопровождения",
      preventionDate: "Дата фиксации",
      preventionFollowUp: "Дата повторного контроля",
      preventionResult: "Результат и примечание",
      preventionActions: "Действия",
      preventionEmpty: "По выбранным условиям записей нет.",
      preventionEdit: "Редактировать",
      preventionDelete: "Удалить",
      preventionSave: "Сохранить",
      preventionCancel: "Отмена",
      preventionModalNew: "Новая профилактическая запись",
      preventionModalEdit: "Редактирование профилактической записи",
      preventionDeleteConfirm: "Удалить эту профилактическую запись?",
      saved: "Изменения сохранены",
    },
    kz: {
      journalTitle: "Сабаққа қатысу журналы",
      journalSubtitle: "Топ студенттерінің айлар бойынша сабаққа қатысуының жиынтық ведомосі.",
      journalHeading: "Студенттердің сабаққа қатысуының жиынтық ведомосі",
      journalText: "Студент сабаққа қатысса «+», қатыспаса «−» белгісін қойыңыз. Демалыс және мереке күндері Қазақстан күнтізбесі бойынша анықталады.",
      academicYear: "2025–2026 оқу жылы",
      group: "Топ",
      monthSections: "10 айлық бөлім",
      students: "Студент саны",
      filled: "Оқу белгілері",
      present: "Қатысқан күндер",
      absent: "Қатыспаған күндер",
      attendanceRate: "Қатысу пайызы",
      weekend: "Демалыс",
      holiday: "Мереке күні",
      day: "Күн",
      student: "Білім алушының аты-жөні",
      legend: "+ — қатысты; − — қатыспады; Д — демалыс; М — мереке күні. Маусым айы бос қалдырылды.",
      yearPlan: "Оқу жылына арналған тәрбие жұмысының жоспары",
      exportCsv: "CSV жүктеу",
      print: "Басып шығару",
      demoNotice: "2НК және әлеуметтік паспорт деректері демонстрациялық түрде толтырылған. Ресми қолданар алдында құжаттар бойынша тексеру қажет.",
      documentsTitle: "Контингент есебі және әлеуметтік құжаттар",
      documentsSubtitle: "Білім алушылар тізілімі, 2НК нысаны және топтың әлеуметтік паспорты.",
      registry: "Білім алушылар тізілімі",
      registryText: "Карточкалар, сұрыптау, білім алушыны қосу және тізімді жүктеу.",
      nk2: "2НК нысаны",
      nk2Text: "Білім алушылар, заңды өкілдер және тұрғылықты жер туралы мәліметтер.",
      socialPassport: "Әлеуметтік паспорт",
      socialPassportText: "Топтың әлеуметтік құрамы.",
      nk2Heading: "2НК нысаны бойынша мәліметтер",
      nk2Subtitle: "ИС22-4Б тобы · 2025–2026 оқу жылы",
      birthDate: "Туған күні",
      iin: "ЖСН",
      representatives: "Заңды өкілдер және олардың жұмыс орны туралы мәліметтер",
      arrivedFrom: "Қай жерден келді",
      address: "Тұрғылықты мекенжайы",
      studentPhone: "Білім алушының телефоны",
      representativePhone: "Заңды өкілдің телефоны",
      socialHeading: "Топтың әлеуметтік паспорты",
      curator: "Куратор",
      totalStudents: "Білім алушылардың жалпы саны",
      male: "Ұлдар",
      female: "Қыздар",
      clubs: "Үйірме және секцияларға қатысады",
      activists: "Студенттік белсенділер",
      nonresident: "Басқа елді мекеннен келгендер",
      dormitory: "Жатақханада тұрады",
      renting: "Жалдамалы тұрғын үйде тұрады",
      nationality: "Басым ұлт",
      incompleteFamily: "Толық емес отбасылардан шыққан білім алушылар",
      asp: "Атаулы әлеуметтік көмек алатын отбасылардан шыққан білім алушылар",
      difficult: "Өмірлік қиын жағдайда жүрген отбасылар",
      lowIncome: "Аз қамтылған отбасылардан шыққан білім алушылар (растайтын құжаттар болған кезде)",
      largeFamily: "Көпбалалы отбасылардан шыққан білім алушылар",
      parentalCare: "Ата-анасының қамқорлығынсыз қалған білім алушылар",
      attention: "Ерекше педагогикалық назарды қажет ететін білім алушылар",
      specialNeeds: "Мүгедектігі немесе ерекше білім беру қажеттіліктері бар білім алушылар",
      fullList: "Топтың толық тізімі",
      representative: "Заңды өкіл",
      note: "Негіздеме / ескерту",
      none: "Мәлімет жоқ",
      demoData: "Демонстрациялық деректер",
      birthDay: "Күн",
      birthMonth: "Ай",
      birthYear: "Жыл",
      preventionNav: "Профилактикалық жұмыс",
      preventionTitle: "Студенттермен профилактикалық жұмыс",
      preventionSubtitle: "Жағдайларды, қабылданған шараларды және жеке сүйемелдеу нәтижелерін есепке алу.",
      preventionKicker: "Жеке сүйемелдеу",
      preventionAdd: "Жағдай қосу",
      preventionExport: "CSV жүктеу",
      preventionTotal: "Барлық жағдай",
      preventionActive: "Сүйемелдеуде",
      preventionResolved: "Аяқталды",
      preventionStudents: "Жұмыстағы студенттер",
      preventionSearch: "Студент немесе сипаттама бойынша іздеу",
      preventionAllCategories: "Барлық санат",
      preventionAllStatuses: "Барлық мәртебе",
      preventionStudent: "Білім алушы",
      preventionCategory: "Жағдай",
      preventionDescription: "Бақыланған жағдайдың сипаттамасы",
      preventionOccurrences: "Жағдай саны",
      preventionMeasure: "Қабылданған шара",
      preventionStatus: "Сүйемелдеу мәртебесі",
      preventionDate: "Тіркеу күні",
      preventionFollowUp: "Қайта бақылау күні",
      preventionResult: "Нәтиже және ескерту",
      preventionActions: "Әрекеттер",
      preventionEmpty: "Таңдалған шарттар бойынша жазба жоқ.",
      preventionEdit: "Өзгерту",
      preventionDelete: "Жою",
      preventionSave: "Сақтау",
      preventionCancel: "Бас тарту",
      preventionModalNew: "Жаңа профилактикалық жазба",
      preventionModalEdit: "Профилактикалық жазбаны өзгерту",
      preventionDeleteConfirm: "Осы профилактикалық жазбаны жою керек пе?",
      saved: "Өзгерістер сақталды",
    },
    en: {
      journalTitle: "Attendance Journal",
      journalSubtitle: "Monthly consolidated attendance register for the group.",
      journalHeading: "Consolidated Student Attendance Register",
      journalText: "Enter “+” when a student attended and “−” when absent. Weekends and public holidays follow Kazakhstan's calendar.",
      academicYear: "2025–2026 academic year",
      group: "Group",
      monthSections: "10 monthly sections",
      students: "Students",
      filled: "Class marks",
      present: "Present",
      absent: "Absent",
      attendanceRate: "Attendance",
      weekend: "Weekend",
      holiday: "Public holiday",
      day: "Day",
      student: "Student name",
      legend: "+ — present; − — absent; W — weekend; H — public holiday. June is intentionally blank.",
      yearPlan: "Annual educational work plan",
      exportCsv: "Export CSV",
      print: "Print",
      demoNotice: "The 2NK and social passport fields contain demonstration data. Verify every value against official student documents before formal use.",
      documentsTitle: "Student Register and Social Documents",
      documentsSubtitle: "Student registry, 2NK form, and group social passport.",
      registry: "Student Registry",
      registryText: "Student records, sorting, adding students, and list export.",
      nk2: "2NK Form",
      nk2Text: "Student, legal representative, and residence information.",
      socialPassport: "Social Passport",
      socialPassportText: "Social composition of the group.",
      nk2Heading: "2NK Form Information",
      nk2Subtitle: "IS22-4B group · 2025–2026 academic year",
      birthDate: "Date of birth",
      iin: "IIN",
      representatives: "Legal representatives and employment information",
      arrivedFrom: "Place of origin",
      address: "Residential address",
      studentPhone: "Student phone",
      representativePhone: "Legal representative phone",
      socialHeading: "Group Social Passport",
      curator: "Curator",
      totalStudents: "Total students",
      male: "Male students",
      female: "Female students",
      clubs: "Attend clubs or sports sections",
      activists: "Student activists",
      nonresident: "Arrived from another locality",
      dormitory: "Live in a dormitory",
      renting: "Live in rented housing",
      nationality: "Predominant nationality",
      incompleteFamily: "Students from single-parent families",
      asp: "Students from families receiving targeted social assistance",
      difficult: "Families in difficult life circumstances",
      lowIncome: "Students from low-income families (with supporting documents)",
      largeFamily: "Students from large families",
      parentalCare: "Students without parental care",
      attention: "Students requiring special pedagogical attention",
      specialNeeds: "Students with disabilities or special educational needs",
      fullList: "Full Group List",
      representative: "Legal representative",
      note: "Basis / note",
      none: "No records",
      demoData: "Demonstration data",
      birthDay: "Day",
      birthMonth: "Month",
      birthYear: "Year",
      preventionNav: "Preventive Support",
      preventionTitle: "Preventive Student Support",
      preventionSubtitle: "Tracking situations, interventions, and individual support outcomes.",
      preventionKicker: "Individual support",
      preventionAdd: "Add situation",
      preventionExport: "Export CSV",
      preventionTotal: "Total situations",
      preventionActive: "Active support",
      preventionResolved: "Resolved",
      preventionStudents: "Students supported",
      preventionSearch: "Search by student or description",
      preventionAllCategories: "All categories",
      preventionAllStatuses: "All statuses",
      preventionStudent: "Student",
      preventionCategory: "Situation",
      preventionDescription: "Observed situation description",
      preventionOccurrences: "Number of occurrences",
      preventionMeasure: "Intervention",
      preventionStatus: "Support status",
      preventionDate: "Recorded date",
      preventionFollowUp: "Follow-up date",
      preventionResult: "Outcome and note",
      preventionActions: "Actions",
      preventionEmpty: "No records match the selected filters.",
      preventionEdit: "Edit",
      preventionDelete: "Delete",
      preventionSave: "Save",
      preventionCancel: "Cancel",
      preventionModalNew: "New preventive support record",
      preventionModalEdit: "Edit preventive support record",
      preventionDeleteConfirm: "Delete this preventive support record?",
      saved: "Changes saved",
    },
  };

  let activeMonthKey = MONTHS[0].key;
  let activeStudentDocument = "registry";
  let persistTimer = null;
  let preventionEditingId = "";
  const preventionFilters = { search: "", category: "all", status: "all" };

  const baseNormalizeGroupWorkspace = normalizeGroupWorkspace;
  normalizeGroupWorkspace = function normalizeGroupWorkspaceWithRecords(workspace = {}, group = DEFAULT_GROUP, fallback = {}) {
    const normalized = baseNormalizeGroupWorkspace(workspace, group, fallback);
    normalized.curatorRecords = clonePlainObject(workspace.curatorRecords || fallback.curatorRecords || {});
    return normalized;
  };

  patchTerminology();
  patchCuratorMaterials();
  const attendanceRoot = installAttendanceRoot();
  const studentWorkspace = installStudentWorkspace();
  const preventionWorkspace = installPreventionWorkspace();

  const baseGetViewConfig = getViewConfig;
  getViewConfig = function getViewConfigWithPrevention(view) {
    if (view === "prevention") {
      return { title: "view.prevention.title", subtitle: "view.prevention.subtitle" };
    }
    return baseGetViewConfig(view);
  };

  const baseRenderShell = renderShell;
  renderShell = function renderShellWithPrevention() {
    baseRenderShell();
    const role = currentAccount()?.role;
    const allowed = ["curator", "college_admin"].includes(role);
    preventionWorkspace.nav.classList.toggle("hidden", !allowed);
    preventionWorkspace.label.textContent = l("preventionNav");
    elements.settingsNavItem?.classList.toggle("hidden", role !== "admin");
    elements.navSettingsLabel?.classList.toggle("hidden", role !== "admin");
    document.getElementById("yearplanNavItem")?.classList.toggle("hidden", role !== "student");
    if (ui.activeView === "prevention") {
      elements.topbarTitle.textContent = l("preventionTitle");
      elements.topbarSubtitle.textContent = l("preventionSubtitle");
    }
  };

  const baseRenderGroupBadges = renderGroupBadges;
  renderGroupBadges = function renderGroupBadgesForRecords() {
    if (requiresSingleGroupSelection() && ui.activeGroup === GROUP_ALL) {
      ui.activeGroup = getAllGroups()[0] || DEFAULT_GROUP;
    }
    baseRenderGroupBadges();
    if (requiresSingleGroupSelection()) {
      elements.groupBadges.querySelector(`[data-group="${GROUP_ALL}"]`)?.remove();
    }
  };

  function requiresSingleGroupSelection() {
    if (currentAccount()?.role !== "college_admin") {
      return false;
    }
    return ui.activeView === "journal" || (ui.activeView === "students" && activeStudentDocument !== "registry");
  }

  const baseRenderJournal = renderJournal;
  renderJournal = function renderJournalWithAttendance() {
    setViewVisibility();
    if (!canViewCuratorRecords()) {
      attendanceRoot.classList.add("hidden");
      setLegacyJournalVisibility(true);
      baseRenderJournal();
      return;
    }
    setLegacyJournalVisibility(false);
    attendanceRoot.classList.remove("hidden");
    renderAttendanceJournal();
    setRecordsTopbar("journal");
  };

  const baseRenderStudents = renderStudents;
  renderStudents = function renderStudentsWithDocuments() {
    renderPrevention();
    if (!canViewCuratorRecords()) {
      studentWorkspace.root.classList.add("hidden");
      studentWorkspace.legacy.classList.remove("hidden");
      baseRenderStudents();
      return;
    }

    studentWorkspace.root.classList.remove("hidden");
    renderStudentDocumentNav();
    if (activeStudentDocument === "registry") {
      studentWorkspace.legacy.classList.remove("hidden");
      studentWorkspace.content.classList.add("hidden");
      baseRenderStudents();
    } else {
      studentWorkspace.legacy.classList.add("hidden");
      studentWorkspace.content.classList.remove("hidden");
      if (activeStudentDocument === "nk2") {
        renderNk2();
      } else {
        renderSocialPassport();
      }
    }
    setRecordsTopbar("students");
  };

  function lang() {
    return typeof getLanguage === "function" ? getLanguage() : "ru";
  }

  function l(key) {
    return COPY[lang()]?.[key] || COPY.ru[key] || key;
  }

  function clonePlainObject(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return {};
    }
    try {
      return JSON.parse(JSON.stringify(value));
    } catch {
      return {};
    }
  }

  function currentRecordsGroup() {
    const account = currentAccount();
    if (account?.role === "curator" && account.group) {
      return account.group;
    }
    return ui.activeGroup && ui.activeGroup !== GROUP_ALL ? ui.activeGroup : DEFAULT_GROUP;
  }

  function canViewCuratorRecords() {
    return ["curator", "admin", "college_admin"].includes(currentAccount()?.role);
  }

  function canEditCuratorRecords() {
    return ["curator", "admin"].includes(currentAccount()?.role);
  }

  function getGroupStudents(groupOverride = "") {
    const group = groupOverride || currentRecordsGroup();
    const students = (state.students || [])
      .filter((student) => student.group === group)
      .slice()
      .sort((left, right) => left.name.localeCompare(right.name, "ru"));

    // The source journals describe the approved 25-person roster. Test records
    // without a personal-file number stay in the general registry, but are not
    // included in official attendance, 2NK, and social-passport forms.
    const officialRoster = students.filter((student) => String(student.fileNumber || "").startsWith(`${group}-`));
    return officialRoster.length === 25 ? officialRoster : students;
  }

  function ensureCuratorRecords(groupOverride = "") {
    const group = groupOverride || currentRecordsGroup();
    state.groupWorkspaces = state.groupWorkspaces && typeof state.groupWorkspaces === "object"
      ? state.groupWorkspaces
      : {};
    if (!state.groupWorkspaces[group]) {
      state.groupWorkspaces[group] = normalizeGroupWorkspace({}, group);
    }

    const workspace = state.groupWorkspaces[group];
    const students = getGroupStudents(group);
    const source = clonePlainObject(workspace.curatorRecords);
    const records = {
      version: 3,
      academicYear: "2025-2026",
      attendance: source.attendance && typeof source.attendance === "object" ? source.attendance : { months: {} },
      nk2: source.nk2 && typeof source.nk2 === "object" ? source.nk2 : {},
      social: source.social && typeof source.social === "object" ? source.social : {},
      prevention: Array.isArray(source.prevention)
        ? source.prevention.map((item) => ({ ...item }))
        : makePreventionDemo(students),
    };
    records.attendance.months = records.attendance.months && typeof records.attendance.months === "object"
      ? records.attendance.months
      : {};

    let changed = Number(source.version || 0) < 3 || !Array.isArray(source.prevention);
    if (Number(source.version || 0) < 3 || !hasAttendanceMarks(records.attendance.months)) {
      records.attendance.months = buildDemoAttendance(students, group);
      changed = true;
    }
    students.forEach((student, index) => {
      if (!records.nk2[student.id]) {
        records.nk2[student.id] = makeNk2Demo(student, index);
        changed = true;
      }
      if (ensureNk2DateParts(records.nk2[student.id])) {
        changed = true;
      }
      if (!records.social[student.id]) {
        records.social[student.id] = makeSocialDemo(student, index);
        changed = true;
      }
    });

    workspace.curatorRecords = records;
    if (changed && canEditCuratorRecords()) {
      schedulePersist();
    }
    return records;
  }

  function hasAttendanceMarks(months) {
    return Object.entries(months || {}).some(([key, students]) =>
      key !== "2026-06" && Object.values(students || {}).some((days) => Object.keys(days || {}).length > 0)
    );
  }

  function buildDemoAttendance(students, group) {
    const months = {};
    MONTHS.forEach((month) => {
      months[month.key] = {};
      if (month.key === "2026-06") {
        return;
      }
      const days = new Date(month.year, month.month + 1, 0).getDate();
      students.forEach((student, studentIndex) => {
        const marks = {};
        for (let day = 1; day <= days; day += 1) {
          const dayInfo = calendarDayInfo(month, day);
          if (!dayInfo.isInstructionDay) {
            continue;
          }
          const protectedStudent = ["is22b-13", "is22b-15"].includes(student.id);
          const seed = seededNumber(`${group}|${student.id}|${dayInfo.dateKey}`);
          const absenceModulo = studentIndex % 7 === 0 ? 13 : studentIndex % 5 === 0 ? 17 : 29;
          marks[String(day)] = protectedStudent || seed % absenceModulo !== 0 ? "+" : "-";
        }
        months[month.key][student.id] = marks;
      });
    });
    return months;
  }

  function seededNumber(value) {
    return [...String(value || "")].reduce((sum, char) => ((sum * 31) + char.charCodeAt(0)) >>> 0, 2166136261);
  }

  function pad(value, size = 2) {
    return String(value).padStart(size, "0");
  }

  function makeNk2Demo(student, index) {
    const seed = seededNumber(student.id);
    const jobs = ["образовательная организация", "сфера услуг", "частная организация", "самозанятость", "место работы уточняется"];
    const origins = ["г. Алматы"];
    const streets = ["ул. Абая", "ул. Жандосова", "ул. Толе би", "ул. Сатпаева", "мкр. Самал-2"];
    const birthYear = 2006 + (seed % 3);
    const birthMonth = 1 + ((seed >> 3) % 12);
    const birthDay = 1 + ((seed >> 7) % 28);
    const birthParts = parseBirthDate(student.birthDate || `${pad(birthDay)}.${pad(birthMonth)}.${birthYear}`);
    return {
      birthDay: birthParts.day,
      birthMonth: birthParts.month,
      birthYear: birthParts.year,
      birthDate: formatBirthDate(birthParts),
      iin: `000000${pad(index + 1, 6)}`,
      parentInfo: `Законный представитель: данные уточняются; место работы: ${jobs[seed % jobs.length]}`,
      arrivedFrom: origins[(seed >> 4) % origins.length],
      address: student.address || `г. Алматы, ${streets[(seed >> 6) % streets.length]}, дом ${10 + (seed % 80)}, кв. ${1 + (index % 90)}`,
      studentPhone: student.phone || `+7 700 000 ${pad(index + 1)} ${pad((seed >> 8) % 100)}`,
      representativePhone: student.parentContact || `+7 701 000 ${pad(index + 1)} ${pad((seed >> 10) % 100)}`,
    };
  }

  function parseBirthDate(value) {
    const text = String(value || "").trim();
    const iso = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (iso) {
      return { day: pad(iso[3]), month: pad(iso[2]), year: iso[1] };
    }
    const local = text.match(/^(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})$/);
    if (local) {
      return { day: pad(local[1]), month: pad(local[2]), year: local[3] };
    }
    return { day: "", month: "", year: "" };
  }

  function formatBirthDate(parts) {
    const day = String(parts?.day || "").trim();
    const month = String(parts?.month || "").trim();
    const year = String(parts?.year || "").trim();
    return day || month || year ? `${day}.${month}.${year}` : "";
  }

  function ensureNk2DateParts(record) {
    if (!record || typeof record !== "object") {
      return false;
    }
    if (record.birthDay || record.birthMonth || record.birthYear) {
      record.birthDate = formatBirthDate({ day: record.birthDay, month: record.birthMonth, year: record.birthYear });
      return false;
    }
    const parts = parseBirthDate(record.birthDate);
    record.birthDay = parts.day;
    record.birthMonth = parts.month;
    record.birthYear = parts.year;
    record.birthDate = formatBirthDate(parts);
    return true;
  }

  function makePreventionDemo(students) {
    const eligibleStudents = students.filter((student) => !["is22b-13", "is22b-15"].includes(student.id));
    const examples = [
      {
        studentIndex: 2,
        category: "lateness",
        description: "Зафиксированы повторяющиеся опоздания на первые учебные занятия.",
        occurrences: 4,
        measure: "conversation",
        status: "monitoring",
        date: "2026-02-05",
        followUpDate: "2026-02-19",
        result: "Проведена беседа, согласован двухнедельный контроль времени прихода.",
      },
      {
        studentIndex: 7,
        category: "uniform",
        description: "Неоднократно не соблюдались установленные требования к внешнему виду.",
        occurrences: 3,
        measure: "representative",
        status: "improving",
        date: "2026-02-11",
        followUpDate: "2026-02-25",
        result: "Требования разъяснены студенту и законному представителю, отмечена положительная динамика.",
      },
      {
        studentIndex: 12,
        category: "language",
        description: "В общении со сверстниками использовалась ненормативная лексика.",
        occurrences: 2,
        measure: "community",
        status: "resolved",
        date: "2026-01-22",
        followUpDate: "2026-02-12",
        result: "Проведена профилактическая беседа; студент добровольно принял участие в общественно полезной акции.",
      },
    ];
    return examples
      .filter((example) => eligibleStudents[example.studentIndex])
      .map((example, index) => ({
        id: `prevention-demo-${index + 1}`,
        studentId: eligibleStudents[example.studentIndex].id,
        category: example.category,
        description: example.description,
        occurrences: example.occurrences,
        measure: example.measure,
        status: example.status,
        date: example.date,
        followUpDate: example.followUpDate,
        result: example.result,
        createdAt: `${example.date}T09:00:00.000Z`,
      }));
  }

  function makeSocialDemo(student, index) {
    const seed = seededNumber(`${student.id}-social`);
    const protectedStudent = ["is22b-13", "is22b-15"].includes(student.id);
    return {
      gender: seed % 4 === 0 ? "female" : "male",
      nationality: "казах",
      club: seed % 3 === 0,
      activist: seed % 7 === 0,
      nonresident: false,
      dormitory: protectedStudent ? false : seed % 13 === 0,
      renting: protectedStudent ? false : seed % 11 === 0,
      incompleteFamily: protectedStudent ? false : seed % 6 === 0,
      aspRecipient: protectedStudent ? false : seed % 12 === 0,
      difficultSituation: protectedStudent ? false : seed % 14 === 0,
      lowIncome: protectedStudent ? false : seed % 10 === 0,
      largeFamily: protectedStudent ? false : student.familyStatus === "large" || seed % 8 === 0,
      representative: `Законный представитель обучающегося № ${index + 1}`,
      note: student.customInfo || student.remarks2526 || l("demoData"),
    };
  }

  function schedulePersist() {
    clearTimeout(persistTimer);
    persistTimer = setTimeout(() => {
      persist();
      const status = document.querySelector("[data-records-save-status]");
      if (status) {
        status.textContent = l("saved");
        setTimeout(() => {
          status.textContent = "";
        }, 1800);
      }
    }, 450);
  }

  function installAttendanceRoot() {
    const view = document.getElementById("view-journal");
    const root = document.createElement("div");
    root.id = "curatorRecordsRoot";
    root.className = "curator-records-root hidden";
    [...view.children].forEach((child) => child.classList.add("legacy-journal-block"));
    view.prepend(root);
    root.addEventListener("click", handleAttendanceClick);
    root.addEventListener("input", handleAttendanceInput);
    return root;
  }

  function setLegacyJournalVisibility(visible) {
    document.querySelectorAll("#view-journal > .legacy-journal-block").forEach((element) => {
      element.classList.toggle("hidden", !visible);
    });
  }

  function installStudentWorkspace() {
    const view = document.getElementById("view-students");
    const legacy = document.createElement("div");
    legacy.className = "student-registry-legacy";
    [...view.children].forEach((child) => legacy.appendChild(child));

    const root = document.createElement("div");
    root.id = "studentDocumentsRoot";
    root.className = "student-documents-root hidden";
    root.innerHTML = `<div class="student-document-nav" data-student-document-nav></div><div data-student-document-content></div>`;
    root.addEventListener("click", handleStudentDocumentClick);
    root.addEventListener("input", handleStudentDocumentInput);
    view.append(root, legacy);
    return {
      root,
      legacy,
      nav: root.querySelector("[data-student-document-nav]"),
      content: root.querySelector("[data-student-document-content]"),
    };
  }

  function installPreventionWorkspace() {
    const studentsNav = document.querySelector('.nav-item[data-view="students"]');
    const nav = document.createElement("button");
    nav.className = "nav-item hidden";
    nav.type = "button";
    nav.dataset.view = "prevention";
    nav.id = "preventionNavItem";
    nav.innerHTML = '<span class="icon">🛡️</span><span data-prevention-nav-label></span>';
    studentsNav.insertAdjacentElement("afterend", nav);

    const view = document.createElement("section");
    view.className = "view";
    view.id = "view-prevention";
    document.querySelector(".content").appendChild(view);

    const modal = document.createElement("div");
    modal.className = "records-modal hidden";
    modal.id = "preventionModal";
    modal.innerHTML = `
      <div class="records-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="preventionModalTitle">
        <div class="records-modal-head">
          <div><span class="records-kicker" data-prevention-modal-kicker></span><h2 id="preventionModalTitle"></h2></div>
          <button class="records-modal-close" type="button" data-prevention-close aria-label="Закрыть">×</button>
        </div>
        <form class="prevention-form" id="preventionForm">
          <label class="prevention-field prevention-field-wide"><span data-prevention-label="student"></span><select name="studentId" required></select></label>
          <label class="prevention-field"><span data-prevention-label="category"></span><select name="category" required></select></label>
          <label class="prevention-field"><span data-prevention-label="occurrences"></span><input name="occurrences" type="number" min="1" max="99" value="1" required></label>
          <label class="prevention-field prevention-field-wide"><span data-prevention-label="description"></span><textarea name="description" rows="3" required></textarea></label>
          <label class="prevention-field"><span data-prevention-label="measure"></span><select name="measure" required></select></label>
          <label class="prevention-field"><span data-prevention-label="status"></span><select name="status" required></select></label>
          <label class="prevention-field"><span data-prevention-label="date"></span><input name="date" type="date" required></label>
          <label class="prevention-field"><span data-prevention-label="followUp"></span><input name="followUpDate" type="date"></label>
          <label class="prevention-field prevention-field-wide"><span data-prevention-label="result"></span><textarea name="result" rows="3"></textarea></label>
          <div class="prevention-form-actions prevention-field-wide">
            <button class="btn btn-ghost" type="button" data-prevention-close></button>
            <button class="btn btn-primary" type="submit" data-prevention-submit></button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    view.addEventListener("click", handlePreventionClick);
    view.addEventListener("input", handlePreventionFilter);
    view.addEventListener("change", handlePreventionFilter);
    modal.addEventListener("click", (event) => {
      if (event.target === modal || event.target.closest("[data-prevention-close]")) {
        closePreventionModal();
      }
    });
    modal.querySelector("form").addEventListener("submit", handlePreventionSubmit);

    return {
      nav,
      label: nav.querySelector("[data-prevention-nav-label]"),
      view,
      modal,
      form: modal.querySelector("form"),
    };
  }

  function setRecordsTopbar(view) {
    if (ui.activeView !== view) {
      return;
    }
    if (view === "journal") {
      elements.topbarTitle.textContent = l("journalTitle");
      elements.topbarSubtitle.textContent = l("journalSubtitle");
      elements.primaryAction.classList.add("hidden");
      elements.secondaryAction.classList.add("hidden");
      return;
    }
    elements.topbarTitle.textContent = l("documentsTitle");
    elements.topbarSubtitle.textContent = l("documentsSubtitle");
    if (activeStudentDocument !== "registry") {
      elements.primaryAction.classList.add("hidden");
      elements.secondaryAction.classList.add("hidden");
    }
  }

  function renderAttendanceJournal() {
    const records = ensureCuratorRecords();
    const month = MONTHS.find((item) => item.key === activeMonthKey) || MONTHS[0];
    const students = getGroupStudents();
    const monthData = records.attendance.months[month.key] || {};
    const metrics = attendanceMetrics(monthData);
    const days = new Date(month.year, month.month + 1, 0).getDate();
    const dayInfos = Array.from({ length: days }, (_, index) => calendarDayInfo(month, index + 1));
    const attendanceRate = metrics.filled ? Math.round((metrics.present / metrics.filled) * 100) : 0;

    attendanceRoot.innerHTML = `
      <section class="records-hero">
        <div>
          <span class="records-kicker">${escapeHtml(l("academicYear"))}</span>
          <h2>${escapeHtml(l("journalHeading"))}</h2>
          <p>${escapeHtml(l("journalText"))}</p>
        </div>
        <div class="records-actions">
          <button class="btn btn-ghost" type="button" data-attendance-export>${escapeHtml(l("exportCsv"))}</button>
          <button class="btn btn-primary" type="button" data-records-print>${escapeHtml(l("print"))}</button>
        </div>
      </section>
      <div class="attendance-months">
        ${MONTHS.map((item, index) => {
          const count = Object.values(records.attendance.months[item.key] || {})
            .reduce((sum, daysMap) => sum + Object.values(daysMap || {}).filter(Boolean).length, 0);
          return `
            <button class="attendance-month-card ${item.key === month.key ? "active" : ""}" type="button" data-month-key="${item.key}">
              <span class="attendance-month-index">${pad(index + 1)} · ${item.year}</span>
              <strong>${escapeHtml(item.labels[lang()] || item.labels.ru)}</strong>
              <small>${count} · ${escapeHtml(l("filled").toLowerCase())}</small>
            </button>
          `;
        }).join("")}
      </div>
      <div class="records-metrics">
        ${metricCard(l("students"), students.length, currentRecordsGroup())}
        ${metricCard(l("present"), metrics.present, month.labels[lang()] || month.labels.ru, "present")}
        ${metricCard(l("absent"), metrics.absent, month.labels[lang()] || month.labels.ru, "absent")}
        ${metricCard(l("attendanceRate"), `${attendanceRate}%`, l("filled"), "rate")}
      </div>
      <section class="records-panel">
        <div class="records-section-head">
          <div>
            <span class="records-kicker">${escapeHtml(l("group"))} ${escapeHtml(currentRecordsGroup())}</span>
            <h2>${escapeHtml(month.labels[lang()] || month.labels.ru)} ${month.year}</h2>
          </div>
          <span class="records-save-status" data-records-save-status></span>
        </div>
        <div class="records-table-wrap">
          <table class="attendance-table">
            <thead><tr>
              <th class="attendance-index">№</th>
              <th class="attendance-student">${escapeHtml(l("student"))}</th>
              ${dayInfos.map((info) => `<th class="attendance-day ${info.kind}" title="${escapeHtml(info.title)}"><span>${info.day}</span><small>${escapeHtml(info.weekday)}</small></th>`).join("")}
              <th class="attendance-total">${escapeHtml(l("present"))}</th>
              <th class="attendance-total absent">${escapeHtml(l("absent"))}</th>
              <th class="attendance-total rate">${escapeHtml(l("attendanceRate"))}</th>
            </tr></thead>
            <tbody>
              ${students.map((student, index) => attendanceRow(student, index, dayInfos, monthData[student.id] || {})).join("")}
            </tbody>
          </table>
        </div>
        <div class="attendance-legend"><span>${escapeHtml(l("legend"))}</span><span>${escapeHtml(l("monthSections"))}</span></div>
      </section>
      <section class="records-panel attendance-year-plan-panel">
        <div class="records-section-head"><div><span class="records-kicker">${escapeHtml(l("academicYear"))}</span><h2>${escapeHtml(l("yearPlan"))}</h2></div></div>
        <div id="attendanceYearPlanContainer"></div>
      </section>
    `;
    if (typeof renderYearPlan === "function") {
      renderYearPlan("attendanceYearPlanContainer");
    }
  }

  function metricCard(label, value, note, metricKey = "") {
    return `<div class="records-metric" ${metricKey ? `data-attendance-metric="${metricKey}"` : ""}><span>${escapeHtml(label)}</span><strong>${escapeHtml(String(value))}</strong><small>${escapeHtml(note || "")}</small></div>`;
  }

  function attendanceRow(student, index, dayInfos, dayValues) {
    const metrics = attendanceMetrics({ [student.id]: dayValues });
    const disabled = canEditCuratorRecords() ? "" : "disabled";
    const rate = metrics.filled ? Math.round((metrics.present / metrics.filled) * 100) : 0;
    return `
      <tr>
        <td class="attendance-index">${index + 1}</td>
        <td class="attendance-student"><strong>${escapeHtml(student.name)}</strong><small>${escapeHtml(student.fileNumber || student.id)}</small></td>
        ${dayInfos.map((info) => {
          const day = String(info.day);
          if (!info.isInstructionDay) {
            const symbol = info.kind === "holiday" ? (lang() === "en" ? "H" : lang() === "kz" ? "М" : "П") : (lang() === "en" ? "W" : lang() === "kz" ? "Д" : "В");
            return `<td class="attendance-day-off ${info.kind}" title="${escapeHtml(info.title)}"><span>${symbol}</span></td>`;
          }
          const value = normalizeAttendanceMark(dayValues[day]);
          const markClass = value === "+" ? "mark-present" : value === "-" ? "mark-absent" : "";
          return `<td><input class="attendance-cell-input ${markClass}" maxlength="1" inputmode="text" aria-label="${escapeHtml(`${student.name}, ${info.day} ${monthLabelForAria(info)}`)}" value="${escapeHtml(value)}" data-attendance-student="${escapeHtml(student.id)}" data-attendance-day="${day}" ${disabled}></td>`;
        }).join("")}
        <td class="attendance-total" data-row-present>${metrics.present}</td>
        <td class="attendance-total absent" data-row-absent>${metrics.absent}</td>
        <td class="attendance-total rate" data-row-rate>${rate}%</td>
      </tr>
    `;
  }

  function monthLabelForAria(info) {
    const month = MONTHS.find((item) => item.year === info.year && item.month === info.month);
    return month?.labels[lang()] || month?.labels.ru || "";
  }

  function normalizeAttendanceMark(value) {
    const normalized = String(value || "").trim().replace(/[−–—]/g, "-");
    if (normalized.includes("-")) return "-";
    if (normalized.includes("+")) return "+";
    return "";
  }

  function attendanceMetrics(monthData) {
    let filled = 0;
    let present = 0;
    let absent = 0;
    Object.values(monthData || {}).forEach((daysMap) => {
      Object.values(daysMap || {}).forEach((value) => {
        const mark = normalizeAttendanceMark(value);
        if (!mark) return;
        filled += 1;
        if (mark === "+") present += 1;
        if (mark === "-") absent += 1;
      });
    });
    return { filled, present, absent };
  }

  function calendarDayInfo(month, day) {
    const date = new Date(month.year, month.month, day);
    const dateKey = `${month.year}-${pad(month.month + 1)}-${pad(day)}`;
    const holiday = KZ_HOLIDAYS[dateKey];
    const weekend = [0, 6].includes(date.getDay());
    const weekdays = {
      ru: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
      kz: ["Жс", "Дс", "Сс", "Ср", "Бс", "Жм", "Сб"],
      en: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
    };
    const kind = holiday ? "holiday" : weekend ? "weekend" : "workday";
    const title = holiday?.[lang()] || holiday?.ru || (weekend ? l("weekend") : `${day} ${month.labels[lang()] || month.labels.ru}`);
    return { day, year: month.year, month: month.month, dateKey, weekday: weekdays[lang()]?.[date.getDay()] || weekdays.ru[date.getDay()], kind, title, isInstructionDay: !holiday && !weekend };
  }

  function handleAttendanceClick(event) {
    const monthButton = event.target.closest("[data-month-key]");
    if (monthButton) {
      activeMonthKey = monthButton.dataset.monthKey;
      renderAttendanceJournal();
      return;
    }
    if (event.target.closest("[data-attendance-export]")) {
      exportAttendanceCsv();
      return;
    }
    if (event.target.closest("[data-records-print]")) {
      window.print();
    }
  }

  function handleAttendanceInput(event) {
    const input = event.target.closest("[data-attendance-student][data-attendance-day]");
    if (!input || !canEditCuratorRecords()) {
      return;
    }
    input.value = normalizeAttendanceMark(input.value);
    input.classList.toggle("mark-present", input.value === "+");
    input.classList.toggle("mark-absent", input.value === "-");
    const records = ensureCuratorRecords();
    records.attendance.months[activeMonthKey] = records.attendance.months[activeMonthKey] || {};
    const studentDays = records.attendance.months[activeMonthKey][input.dataset.attendanceStudent] || {};
    if (input.value) {
      studentDays[input.dataset.attendanceDay] = input.value;
    } else {
      delete studentDays[input.dataset.attendanceDay];
    }
    records.attendance.months[activeMonthKey][input.dataset.attendanceStudent] = studentDays;
    const rowMetrics = attendanceMetrics({ student: studentDays });
    const row = input.closest("tr");
    if (row) {
      row.querySelector("[data-row-present]").textContent = rowMetrics.present;
      row.querySelector("[data-row-absent]").textContent = rowMetrics.absent;
      row.querySelector("[data-row-rate]").textContent = `${rowMetrics.filled ? Math.round((rowMetrics.present / rowMetrics.filled) * 100) : 0}%`;
    }
    const monthMetrics = attendanceMetrics(records.attendance.months[activeMonthKey]);
    attendanceRoot.querySelector('[data-attendance-metric="present"] strong').textContent = monthMetrics.present;
    attendanceRoot.querySelector('[data-attendance-metric="absent"] strong').textContent = monthMetrics.absent;
    attendanceRoot.querySelector('[data-attendance-metric="rate"] strong').textContent = `${monthMetrics.filled ? Math.round((monthMetrics.present / monthMetrics.filled) * 100) : 0}%`;
    schedulePersist();
  }

  function renderStudentDocumentNav() {
    studentWorkspace.nav.innerHTML = [
      ["registry", "01", l("registry"), l("registryText")],
      ["nk2", "02", l("nk2"), l("nk2Text")],
      ["social", "03", l("socialPassport"), l("socialPassportText")],
    ].map(([key, number, title, text]) => `
      <button class="student-document-card ${activeStudentDocument === key ? "active" : ""}" type="button" data-student-document="${key}">
        <span class="student-document-icon">${number}</span>
        <span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(text)}</small></span>
      </button>
    `).join("");
  }

  function handleStudentDocumentClick(event) {
    const tab = event.target.closest("[data-student-document]");
    if (tab) {
      activeStudentDocument = tab.dataset.studentDocument;
      renderAll();
      return;
    }
    if (event.target.closest("[data-nk2-export]")) {
      exportNk2Csv();
      return;
    }
    if (event.target.closest("[data-social-export]")) {
      exportSocialCsv();
      return;
    }
    if (event.target.closest("[data-records-print]")) {
      window.print();
    }
  }

  function handleStudentDocumentInput(event) {
    const input = event.target.closest("[data-nk2-student][data-nk2-field]");
    if (!input || !canEditCuratorRecords()) {
      return;
    }
    const records = ensureCuratorRecords();
    const row = records.nk2[input.dataset.nk2Student] || {};
    const field = input.dataset.nk2Field;
    if (["birthDay", "birthMonth", "birthYear"].includes(field)) {
      const maxLength = field === "birthYear" ? 4 : 2;
      input.value = input.value.replace(/\D/g, "").slice(0, maxLength);
      if (input.value.length === 2 && field === "birthDay") {
        input.value = pad(Math.min(Math.max(Number(input.value), 1), 31));
      }
      if (input.value.length === 2 && field === "birthMonth") {
        input.value = pad(Math.min(Math.max(Number(input.value), 1), 12));
      }
      row[field] = input.value;
      row.birthDate = formatBirthDate({ day: row.birthDay, month: row.birthMonth, year: row.birthYear });
      if (input.value.length === maxLength && input.nextElementSibling instanceof HTMLInputElement) {
        input.nextElementSibling.focus();
      }
    } else {
      row[field] = input.value;
    }
    records.nk2[input.dataset.nk2Student] = row;
    schedulePersist();
  }

  function renderNk2() {
    const records = ensureCuratorRecords();
    const students = getGroupStudents();
    const disabled = canEditCuratorRecords() ? "" : "disabled";
    studentWorkspace.content.innerHTML = `
      <section class="records-hero">
        <div><span class="records-kicker">${escapeHtml(l("academicYear"))}</span><h2>${escapeHtml(l("nk2Heading"))}</h2><p>${escapeHtml(l("nk2Subtitle"))}</p></div>
        <div class="records-actions"><button class="btn btn-ghost" type="button" data-nk2-export>${escapeHtml(l("exportCsv"))}</button><button class="btn btn-primary" type="button" data-records-print>${escapeHtml(l("print"))}</button></div>
      </section>
      <section class="records-panel">
        <div class="records-section-head"><div><h2>${escapeHtml(l("nk2"))}</h2><p>${escapeHtml(l("group"))} ${escapeHtml(currentRecordsGroup())} · ${students.length}</p></div><span class="records-save-status" data-records-save-status></span></div>
        <div class="records-table-wrap"><table class="records-data-table"><thead><tr>
          <th>№</th><th>${escapeHtml(l("student"))}</th><th>${escapeHtml(l("birthDate"))}</th><th>${escapeHtml(l("iin"))}</th><th>${escapeHtml(l("representatives"))}</th><th>${escapeHtml(l("arrivedFrom"))}</th><th>${escapeHtml(l("address"))}</th><th>${escapeHtml(l("studentPhone"))}</th><th>${escapeHtml(l("representativePhone"))}</th>
        </tr></thead><tbody>
          ${students.map((student, index) => nk2Row(student, records.nk2[student.id], index, disabled)).join("")}
        </tbody></table></div>
      </section>
    `;
  }

  function nk2Row(student, record, index, disabled) {
    const field = (name, textarea = false) => {
      const value = escapeHtml(record?.[name] || "");
      return textarea
        ? `<textarea class="records-inline-textarea" data-nk2-student="${escapeHtml(student.id)}" data-nk2-field="${name}" ${disabled}>${value}</textarea>`
        : `<input class="records-inline-input" value="${value}" data-nk2-student="${escapeHtml(student.id)}" data-nk2-field="${name}" ${disabled}>`;
    };
    const birthDateFields = `
      <div class="birth-date-fields">
        <input inputmode="numeric" maxlength="2" placeholder="ДД" aria-label="${escapeHtml(l("birthDay"))}" value="${escapeHtml(record?.birthDay || "")}" data-nk2-student="${escapeHtml(student.id)}" data-nk2-field="birthDay" ${disabled}>
        <input inputmode="numeric" maxlength="2" placeholder="ММ" aria-label="${escapeHtml(l("birthMonth"))}" value="${escapeHtml(record?.birthMonth || "")}" data-nk2-student="${escapeHtml(student.id)}" data-nk2-field="birthMonth" ${disabled}>
        <input inputmode="numeric" maxlength="4" placeholder="ГГГГ" aria-label="${escapeHtml(l("birthYear"))}" value="${escapeHtml(record?.birthYear || "")}" data-nk2-student="${escapeHtml(student.id)}" data-nk2-field="birthYear" ${disabled}>
      </div>`;
    return `<tr><td class="records-row-number">${index + 1}</td><td><strong>${escapeHtml(student.name)}</strong></td><td>${birthDateFields}</td><td>${field("iin")}</td><td>${field("parentInfo", true)}</td><td>${field("arrivedFrom")}</td><td>${field("address", true)}</td><td>${field("studentPhone")}</td><td>${field("representativePhone")}</td></tr>`;
  }

  function renderSocialPassport() {
    const records = ensureCuratorRecords();
    const students = getGroupStudents();
    const socialRows = students.map((student) => ({ student, social: records.social[student.id], nk2: records.nk2[student.id] }));
    const categories = [
      ["incompleteFamily", l("incompleteFamily"), (row) => row.social.incompleteFamily],
      ["aspRecipient", l("asp"), (row) => row.social.aspRecipient],
      ["difficultSituation", l("difficult"), (row) => row.social.difficultSituation],
      ["lowIncome", l("lowIncome"), (row) => row.social.lowIncome],
      ["largeFamily", l("largeFamily"), (row) => row.social.largeFamily || row.student.familyStatus === "large"],
      ["parentalCare", l("parentalCare"), (row) => row.student.orphanStatus !== "none"],
      ["attention", l("attention"), (row) => row.student.accountingStatus !== "none" || ["support", "monitoring"].includes(row.student.status)],
      ["specialNeeds", l("specialNeeds"), (row) => row.student.healthStatus === "disability"],
    ];
    const summary = [
      [l("totalStudents"), students.length],
      [l("male"), socialRows.filter((row) => row.social.gender === "male").length],
      [l("female"), socialRows.filter((row) => row.social.gender === "female").length],
      [l("clubs"), socialRows.filter((row) => row.social.club).length],
      [l("activists"), socialRows.filter((row) => row.social.activist).length],
      [l("nonresident"), socialRows.filter((row) => row.social.nonresident).length],
      [l("dormitory"), socialRows.filter((row) => row.social.dormitory).length],
      [l("renting"), socialRows.filter((row) => row.social.renting).length],
      [l("nationality"), lang() === "kz" ? "қазақ" : lang() === "en" ? "Kazakh" : "казахская"],
    ];

    studentWorkspace.content.innerHTML = `
      <section class="records-hero"><div><span class="records-kicker">${escapeHtml(l("academicYear"))}</span><h2>${escapeHtml(l("socialHeading"))}</h2><p>${escapeHtml(l("group"))} ${escapeHtml(currentRecordsGroup())} · ${escapeHtml(l("curator"))}: ${escapeHtml(state.profile?.curatorName || DEFAULT_CURATOR_NAME)}</p></div><div class="records-actions"><button class="btn btn-ghost" type="button" data-social-export>${escapeHtml(l("exportCsv"))}</button><button class="btn btn-primary" type="button" data-records-print>${escapeHtml(l("print"))}</button></div></section>
      <section class="records-panel"><div class="social-summary-grid">${summary.map(([label, value]) => `<div class="social-summary-card"><span>${escapeHtml(label)}</span><strong>${escapeHtml(String(value))}</strong></div>`).join("")}</div></section>
      <section class="records-panel"><div class="records-section-head"><div><h2>${escapeHtml(l("socialPassport"))}</h2><p>${escapeHtml(l("socialPassportText"))}</p></div></div><div class="social-sections">
        ${categories.map(([key, title, predicate], index) => socialCategorySection(key, title, socialRows.filter(predicate), index < 2)).join("")}
        ${socialCategorySection("fullList", l("fullList"), socialRows, false)}
      </div></section>
    `;
  }

  function socialCategorySection(key, title, rows, open) {
    return `<details class="social-section" ${open ? "open" : ""}><summary><span>${escapeHtml(title)}</span><span class="social-count">${rows.length}</span></summary>${rows.length ? `<div class="records-table-wrap"><table class="records-data-table"><thead><tr><th>№</th><th>${escapeHtml(l("student"))}</th><th>${escapeHtml(l("birthDate"))}</th><th>${escapeHtml(l("address"))}</th><th>${escapeHtml(l("representative"))}</th><th>${escapeHtml(l("note"))}</th></tr></thead><tbody>${rows.map((row, index) => `<tr><td class="records-row-number">${index + 1}</td><td><strong>${escapeHtml(row.student.name)}</strong><br><small>${escapeHtml(row.student.fileNumber || row.student.id)}</small></td><td>${escapeHtml(row.nk2.birthDate)}</td><td>${escapeHtml(row.nk2.address)}</td><td>${escapeHtml(row.social.representative)}</td><td>${escapeHtml(row.social.note || l("demoData"))}</td></tr>`).join("")}</tbody></table></div>` : `<div class="social-empty">${escapeHtml(l("none"))}</div>`}</details>`;
  }

  function preventionDefinitionLabel(definitions, key) {
    const item = definitions.find((definition) => definition.key === key);
    return item?.labels?.[lang()] || item?.labels?.ru || key;
  }

  function renderPrevention() {
    if (!["curator", "college_admin"].includes(currentAccount()?.role)) {
      preventionWorkspace.view.innerHTML = "";
      return;
    }
    const scope = preventionScopeData();
    const records = { prevention: scope.prevention };
    const active = records.prevention.filter((item) => item.status !== "resolved").length;
    const resolved = records.prevention.filter((item) => item.status === "resolved").length;
    const studentCount = new Set(records.prevention.map((item) => item.studentId)).size;
    preventionWorkspace.view.innerHTML = `
      <section class="records-hero prevention-hero">
        <div><span class="records-kicker">${escapeHtml(l("preventionKicker"))}</span><h2>${escapeHtml(l("preventionTitle"))}</h2><p>${escapeHtml(l("preventionSubtitle"))}</p></div>
        <div class="records-actions"><button class="btn btn-ghost" type="button" data-prevention-export>${escapeHtml(l("preventionExport"))}</button>${canEditCuratorRecords() ? `<button class="btn btn-primary" type="button" data-prevention-add>${escapeHtml(l("preventionAdd"))}</button>` : ""}</div>
      </section>
      <div class="records-metrics">
        ${metricCard(l("preventionTotal"), records.prevention.length, scope.label)}
        ${metricCard(l("preventionActive"), active, l("preventionStatus"))}
        ${metricCard(l("preventionResolved"), resolved, l("preventionResult"))}
        ${metricCard(l("preventionStudents"), studentCount, scope.label)}
      </div>
      <section class="records-panel prevention-panel">
        <div class="prevention-filters">
          <input class="records-filter-input" type="search" data-prevention-search value="${escapeHtml(preventionFilters.search)}" placeholder="${escapeHtml(l("preventionSearch"))}">
          <select class="records-filter-select" data-prevention-category>
            <option value="all">${escapeHtml(l("preventionAllCategories"))}</option>
            ${PREVENTION_CATEGORIES.map((item) => `<option value="${item.key}" ${preventionFilters.category === item.key ? "selected" : ""}>${escapeHtml(preventionDefinitionLabel(PREVENTION_CATEGORIES, item.key))}</option>`).join("")}
          </select>
          <select class="records-filter-select" data-prevention-status>
            <option value="all">${escapeHtml(l("preventionAllStatuses"))}</option>
            ${PREVENTION_STATUSES.map((item) => `<option value="${item.key}" ${preventionFilters.status === item.key ? "selected" : ""}>${escapeHtml(preventionDefinitionLabel(PREVENTION_STATUSES, item.key))}</option>`).join("")}
          </select>
        </div>
        <div data-prevention-list>${preventionTableHtml(records, scope.students)}</div>
      </section>
    `;
  }

  function preventionScopeData() {
    if (currentAccount()?.role === "college_admin" && ui.activeGroup === GROUP_ALL) {
      const groups = getAllGroups();
      const students = groups.flatMap((group) => getGroupStudents(group));
      const prevention = groups.flatMap((group) => ensureCuratorRecords(group).prevention.map((item) => ({ ...item, group })));
      return { students, prevention, label: t("group.all") };
    }
    return {
      students: getGroupStudents(),
      prevention: ensureCuratorRecords().prevention,
      label: currentRecordsGroup(),
    };
  }

  function getFilteredPrevention(records, students) {
    const query = preventionFilters.search.trim().toLocaleLowerCase(lang());
    return records.prevention.filter((item) => {
      const student = students.find((candidate) => candidate.id === item.studentId);
      const searchable = `${student?.name || ""} ${student?.group || item.group || ""} ${item.description || ""} ${item.result || ""}`.toLocaleLowerCase(lang());
      return (!query || searchable.includes(query))
        && (preventionFilters.category === "all" || item.category === preventionFilters.category)
        && (preventionFilters.status === "all" || item.status === preventionFilters.status);
    });
  }

  function preventionTableHtml(records, students) {
    const filtered = getFilteredPrevention(records, students);
    if (!filtered.length) {
      return `<div class="social-empty prevention-empty">${escapeHtml(l("preventionEmpty"))}</div>`;
    }
    return `
      <div class="records-table-wrap"><table class="records-data-table prevention-table"><thead><tr>
        <th>${escapeHtml(l("preventionStudent"))}</th><th>${escapeHtml(l("preventionCategory"))}</th><th>${escapeHtml(l("preventionDescription"))}</th><th>${escapeHtml(l("preventionOccurrences"))}</th><th>${escapeHtml(l("preventionMeasure"))}</th><th>${escapeHtml(l("preventionStatus"))}</th><th>${escapeHtml(l("preventionDate"))}</th><th>${escapeHtml(l("preventionFollowUp"))}</th><th>${escapeHtml(l("preventionResult"))}</th><th>${escapeHtml(l("preventionActions"))}</th>
      </tr></thead><tbody>${filtered.map((item) => {
        const student = students.find((candidate) => candidate.id === item.studentId);
        return `<tr>
          <td><strong>${escapeHtml(student?.name || l("none"))}</strong><br><small>${escapeHtml(`${student?.group || item.group || ""} · ${student?.fileNumber || ""}`)}</small></td>
          <td><span class="prevention-tag">${escapeHtml(preventionDefinitionLabel(PREVENTION_CATEGORIES, item.category))}</span></td>
          <td>${escapeHtml(item.description || "")}</td>
          <td class="prevention-occurrences">${escapeHtml(String(item.occurrences || 1))}</td>
          <td>${escapeHtml(preventionDefinitionLabel(PREVENTION_MEASURES, item.measure))}</td>
          <td><span class="prevention-status status-${escapeHtml(item.status)}">${escapeHtml(preventionDefinitionLabel(PREVENTION_STATUSES, item.status))}</span></td>
          <td>${escapeHtml(formatPreventionDate(item.date))}</td>
          <td>${escapeHtml(formatPreventionDate(item.followUpDate))}</td>
          <td>${escapeHtml(item.result || "—")}</td>
          <td>${canEditCuratorRecords() ? `<div class="prevention-row-actions"><button type="button" data-prevention-edit="${escapeHtml(item.id)}" title="${escapeHtml(l("preventionEdit"))}">✏️</button><button type="button" data-prevention-delete="${escapeHtml(item.id)}" title="${escapeHtml(l("preventionDelete"))}">🗑️</button></div>` : `<span class="table-note">—</span>`}</td>
        </tr>`;
      }).join("")}</tbody></table></div>`;
  }

  function renderPreventionList() {
    const container = preventionWorkspace.view.querySelector("[data-prevention-list]");
    if (container) {
      const scope = preventionScopeData();
      container.innerHTML = preventionTableHtml({ prevention: scope.prevention }, scope.students);
    }
  }

  function formatPreventionDate(value) {
    if (!value) return "—";
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(lang() === "kz" ? "kk-KZ" : lang() === "en" ? "en-GB" : "ru-RU");
  }

  function handlePreventionFilter(event) {
    if (event.target.matches("[data-prevention-search]")) {
      preventionFilters.search = event.target.value;
      renderPreventionList();
      return;
    }
    if (event.type === "change" && event.target.matches("[data-prevention-category]")) {
      preventionFilters.category = event.target.value;
      renderPreventionList();
      return;
    }
    if (event.type === "change" && event.target.matches("[data-prevention-status]")) {
      preventionFilters.status = event.target.value;
      renderPreventionList();
    }
  }

  function handlePreventionClick(event) {
    if (event.target.closest("[data-prevention-add]") && canEditCuratorRecords()) {
      openPreventionModal();
      return;
    }
    if (event.target.closest("[data-prevention-export]")) {
      exportPreventionCsv();
      return;
    }
    const edit = event.target.closest("[data-prevention-edit]");
    if (edit) {
      const item = ensureCuratorRecords().prevention.find((record) => record.id === edit.dataset.preventionEdit);
      if (item) openPreventionModal(item);
      return;
    }
    const remove = event.target.closest("[data-prevention-delete]");
    if (remove && canEditCuratorRecords() && window.confirm(l("preventionDeleteConfirm"))) {
      const records = ensureCuratorRecords();
      records.prevention = records.prevention.filter((item) => item.id !== remove.dataset.preventionDelete);
      schedulePersist();
      renderPrevention();
    }
  }

  function openPreventionModal(item = null) {
    const form = preventionWorkspace.form;
    const students = getGroupStudents();
    preventionEditingId = item?.id || "";
    preventionWorkspace.modal.classList.remove("hidden");
    preventionWorkspace.modal.querySelector("[data-prevention-modal-kicker]").textContent = l("preventionKicker");
    preventionWorkspace.modal.querySelector("#preventionModalTitle").textContent = item ? l("preventionModalEdit") : l("preventionModalNew");
    const labelKeys = { student: "preventionStudent", category: "preventionCategory", occurrences: "preventionOccurrences", description: "preventionDescription", measure: "preventionMeasure", status: "preventionStatus", date: "preventionDate", followUp: "preventionFollowUp", result: "preventionResult" };
    preventionWorkspace.modal.querySelectorAll("[data-prevention-label]").forEach((label) => {
      label.textContent = l(labelKeys[label.dataset.preventionLabel]);
    });
    form.elements.studentId.innerHTML = students.map((student) => `<option value="${escapeHtml(student.id)}">${escapeHtml(student.name)}</option>`).join("");
    form.elements.category.innerHTML = PREVENTION_CATEGORIES.map((definition) => `<option value="${definition.key}">${escapeHtml(preventionDefinitionLabel(PREVENTION_CATEGORIES, definition.key))}</option>`).join("");
    form.elements.measure.innerHTML = PREVENTION_MEASURES.map((definition) => `<option value="${definition.key}">${escapeHtml(preventionDefinitionLabel(PREVENTION_MEASURES, definition.key))}</option>`).join("");
    form.elements.status.innerHTML = PREVENTION_STATUSES.map((definition) => `<option value="${definition.key}">${escapeHtml(preventionDefinitionLabel(PREVENTION_STATUSES, definition.key))}</option>`).join("");
    preventionWorkspace.modal.querySelector("[data-prevention-close]:not(.records-modal-close)").textContent = l("preventionCancel");
    preventionWorkspace.modal.querySelector("[data-prevention-submit]").textContent = l("preventionSave");
    form.reset();
    form.elements.studentId.value = item?.studentId || students[0]?.id || "";
    form.elements.category.value = item?.category || PREVENTION_CATEGORIES[0].key;
    form.elements.occurrences.value = String(item?.occurrences || 1);
    form.elements.description.value = item?.description || "";
    form.elements.measure.value = item?.measure || PREVENTION_MEASURES[0].key;
    form.elements.status.value = item?.status || "new";
    form.elements.date.value = item?.date || new Date().toISOString().slice(0, 10);
    form.elements.followUpDate.value = item?.followUpDate || "";
    form.elements.result.value = item?.result || "";
    form.elements.studentId.focus();
  }

  function closePreventionModal() {
    preventionWorkspace.modal.classList.add("hidden");
    preventionEditingId = "";
  }

  function handlePreventionSubmit(event) {
    event.preventDefault();
    if (!canEditCuratorRecords()) return;
    const form = preventionWorkspace.form;
    const records = ensureCuratorRecords();
    const existing = records.prevention.find((item) => item.id === preventionEditingId);
    const item = {
      id: existing?.id || `prevention-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
      studentId: form.elements.studentId.value,
      category: form.elements.category.value,
      description: form.elements.description.value.trim(),
      occurrences: Math.min(Math.max(Number(form.elements.occurrences.value) || 1, 1), 99),
      measure: form.elements.measure.value,
      status: form.elements.status.value,
      date: form.elements.date.value,
      followUpDate: form.elements.followUpDate.value,
      result: form.elements.result.value.trim(),
      createdAt: existing?.createdAt || new Date().toISOString(),
    };
    if (existing) {
      records.prevention = records.prevention.map((record) => record.id === existing.id ? item : record);
    } else {
      records.prevention.unshift(item);
    }
    schedulePersist();
    closePreventionModal();
    renderPrevention();
  }

  function exportPreventionCsv() {
    const scope = preventionScopeData();
    const rows = [[l("group"), l("preventionStudent"), l("preventionCategory"), l("preventionDescription"), l("preventionOccurrences"), l("preventionMeasure"), l("preventionStatus"), l("preventionDate"), l("preventionFollowUp"), l("preventionResult")]];
    scope.prevention.forEach((item) => {
      const students = scope.students;
      const student = students.find((candidate) => candidate.id === item.studentId);
      rows.push([student?.group || item.group || "", student?.name || "", preventionDefinitionLabel(PREVENTION_CATEGORIES, item.category), item.description, item.occurrences, preventionDefinitionLabel(PREVENTION_MEASURES, item.measure), preventionDefinitionLabel(PREVENTION_STATUSES, item.status), item.date, item.followUpDate, item.result]);
    });
    downloadCsv(`prevention-${scope.label}.csv`, rows);
  }

  function exportAttendanceCsv() {
    const records = ensureCuratorRecords();
    const month = MONTHS.find((item) => item.key === activeMonthKey) || MONTHS[0];
    const days = new Date(month.year, month.month + 1, 0).getDate();
    const monthData = records.attendance.months[month.key] || {};
    const dayInfos = Array.from({ length: days }, (_, index) => calendarDayInfo(month, index + 1));
    const rows = [["№", l("student"), ...dayInfos.map((info) => `${info.day} ${info.weekday}`), l("present"), l("absent"), l("attendanceRate")]];
    getGroupStudents().forEach((student, index) => {
      const values = monthData[student.id] || {};
      const metrics = attendanceMetrics({ [student.id]: values });
      const rate = metrics.filled ? Math.round((metrics.present / metrics.filled) * 100) : 0;
      rows.push([
        index + 1,
        student.name,
        ...dayInfos.map((info) => info.isInstructionDay ? normalizeAttendanceMark(values[String(info.day)]) : (info.kind === "holiday" ? l("holiday") : l("weekend"))),
        metrics.present,
        metrics.absent,
        `${rate}%`,
      ]);
    });
    downloadCsv(`attendance-${currentRecordsGroup()}-${month.key}.csv`, rows);
  }

  function exportNk2Csv() {
    const records = ensureCuratorRecords();
    const rows = [["№", l("student"), l("birthDate"), l("iin"), l("representatives"), l("arrivedFrom"), l("address"), l("studentPhone"), l("representativePhone")]];
    getGroupStudents().forEach((student, index) => {
      const item = records.nk2[student.id];
      rows.push([index + 1, student.name, item.birthDate, item.iin, item.parentInfo, item.arrivedFrom, item.address, item.studentPhone, item.representativePhone]);
    });
    downloadCsv(`2NK-${currentRecordsGroup()}.csv`, rows);
  }

  function exportSocialCsv() {
    const records = ensureCuratorRecords();
    const rows = [["№", l("student"), l("iin"), l("studentPhone"), l("largeFamily"), l("parentalCare"), l("attention"), l("specialNeeds"), l("note")]];
    getGroupStudents().forEach((student, index) => {
      const social = records.social[student.id];
      const nk2 = records.nk2[student.id];
      rows.push([index + 1, student.name, nk2.iin, nk2.studentPhone, social.largeFamily ? "Да" : "Нет", student.orphanStatus !== "none" ? "Да" : "Нет", student.accountingStatus !== "none" ? "Да" : "Нет", student.healthStatus === "disability" ? "Да" : "Нет", social.note]);
    });
    downloadCsv(`social-passport-${currentRecordsGroup()}.csv`, rows);
  }

  function downloadCsv(fileName, rows) {
    const csv = rows.map((row) => row.map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`).join(";")).join("\r\n");
    const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function patchTerminology() {
    const riskHigh = RISK_DEFS.find((item) => item.key === "high");
    if (riskHigh) {
      riskHigh.labels = { ru: "Требует особого педагогического внимания", kz: "Ерекше педагогикалық назар қажет", en: "Requires Special Pedagogical Attention" };
    }
    const healthStandard = HEALTH_STATUS_DEFS.find((item) => item.key === "standard");
    const healthDisability = HEALTH_STATUS_DEFS.find((item) => item.key === "disability");
    if (healthStandard) healthStandard.labels = { ru: "Особые потребности не указаны", kz: "Ерекше қажеттілік көрсетілмеген", en: "No Special Needs Specified" };
    if (healthDisability) healthDisability.labels = { ru: "Лицо с инвалидностью / особые образовательные потребности", kz: "Мүгедектігі / ерекше білім беру қажеттілігі бар", en: "Disability / Special Educational Needs" };
    const orphanLabels = {
      none: { ru: "Специальный статус отсутствует", kz: "Арнайы мәртебе жоқ", en: "No Special Status" },
      care: { ru: "Оставшийся без попечения родителей", kz: "Ата-анасының қамқорлығынсыз қалған", en: "Without Parental Care" },
    };
    ORPHAN_STATUS_DEFS.forEach((item) => {
      item.labels = orphanLabels[item.key] || item.labels;
    });
    Object.assign(TEXT.ru, {
      "nav.journal": "Журнал посещаемости",
      "view.journal.title": "Журнал посещаемости",
      "view.journal.subtitle": "Сводная ведомость посещаемости группы по месяцам.",
      "nav.students": "Контингент и документы",
      "view.students.title": "Учет контингента и социальные документы",
      "view.students.subtitle": "Реестр обучающихся, форма 2НК и социальный паспорт.",
      "view.prevention.title": "Профилактическая работа со студентами",
      "view.prevention.subtitle": "Учет ситуаций, принятых мер и результатов индивидуального сопровождения.",
      "label.studentOrphanStatus": "Статус оставшегося без попечения родителей",
      "filter.allOrphans": "Все статусы",
    });
    Object.assign(TEXT.kz, {
      "nav.journal": "Сабаққа қатысу журналы",
      "view.journal.title": "Сабаққа қатысу журналы",
      "view.journal.subtitle": "Топтың айлар бойынша сабаққа қатысуының жиынтық ведомосі.",
      "nav.students": "Контингент және құжаттар",
      "view.students.title": "Контингент есебі және әлеуметтік құжаттар",
      "view.students.subtitle": "Білім алушылар тізілімі, 2НК нысаны және әлеуметтік паспорт.",
      "view.prevention.title": "Студенттермен профилактикалық жұмыс",
      "view.prevention.subtitle": "Жағдайларды, қабылданған шараларды және жеке сүйемелдеу нәтижелерін есепке алу.",
      "label.studentOrphanStatus": "Ата-анасының қамқорлығынсыз қалған мәртебе",
      "filter.allOrphans": "Барлық мәртебелер",
    });
    Object.assign(TEXT.en, {
      "nav.journal": "Attendance Journal",
      "view.journal.title": "Attendance Journal",
      "view.journal.subtitle": "Monthly consolidated group attendance register.",
      "nav.students": "Register and Documents",
      "view.students.title": "Student Register and Social Documents",
      "view.students.subtitle": "Student registry, 2NK form, and social passport.",
      "view.prevention.title": "Preventive Student Support",
      "view.prevention.subtitle": "Tracking situations, interventions, and individual support outcomes.",
      "label.studentOrphanStatus": "Without parental care status",
      "filter.allOrphans": "All statuses",
    });
  }

  function patchCuratorMaterials() {
    const groupReport = CURATOR_MATERIALS.find((item) => item.id === "group-report");
    const yearReport = CURATOR_MATERIALS.find((item) => item.id === "year-report");
    const remaining = CURATOR_MATERIALS.filter((item) => !["group-report", "year-report"].includes(item.id));
    const annualReport = {
      id: "annual-group-report",
      tone: "blue",
      title: "Годовой отчет по группе",
      subtitle: "Итоги работы группы ИС22-4Б за 2025–2026 учебный год",
      description: "Единый годовой отчет, объединяющий презентационные материалы, результаты воспитательной работы и итоговую документацию группы.",
      files: [...(groupReport?.files || []), ...(yearReport?.files || [])],
    };
    const classHour = remaining.find((item) => item.id === "class-hour");
    if (classHour) {
      classHour.title = "Разработка и проведение открытых классных часов";
      classHour.subtitle = "Сценарии, методические разработки и протоколы";
      classHour.description = "Материалы по подготовке, проведению и анализу открытых классных часов группы.";
    }
    CURATOR_MATERIALS.splice(0, CURATOR_MATERIALS.length, annualReport, ...remaining);
    if (["group-report", "year-report"].includes(ui.activeMaterialId)) {
      ui.activeMaterialId = "annual-group-report";
    }
  }
})();
