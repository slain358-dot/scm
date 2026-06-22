const STORAGE_KEY = "scm-vr-system-v3";
const SIDEBAR_COLLAPSED_KEY = "scm-sidebar-collapsed";
const JOURNAL_PAGE_SIZE = 6;
const STUDENT_PAGE_SIZE = 4;
const EVENT_PAGE_SIZE = 6;
const GROUP_ALL = "__all__";
const EVENT_GROUP_ALL = "__all_groups__";
const DEFAULT_GROUP = "ИС22-4Б";
const DEFAULT_CURATOR_NAME = "Сауле Бактыбаевна";
const LANGUAGES = ["ru", "kz", "en"];
const THEMES = ["light", "dark"];
const API_BASE = window.location.protocol === "file:" ? "http://127.0.0.1:8080" : "";
const SESSION_ACCOUNT_STORAGE_KEY = "scm-session-account-id";
const STUDENT_SYNC_INTERVAL_MS = 15000;
const LEGACY_CURATOR_NAMES = ["Айгерим Бекова"];
const PERSONAL_FILE_BASE_URL = "/docs/personal-files";
const PERSONAL_FILE_BY_STUDENT_ID = {
  "is22b-01": "Алфёрова Анна.docx",
  "is22b-02": "Аманкелдин Саид.docx",
  "is22b-03": "Асанов Саят.docx",
  "is22b-04": "Әлібек Рауан.docx",
  "is22b-05": "Бадирова Аяжан.docx",
  "is22b-06": "Байжан Дінмұхаммед.docx",
  "is22b-07": "Басымбек Ерасыл.docx",
  "is22b-08": "Беляков Владимир.docx",
  "is22b-09": "Буравов Данил.docx",
  "is22b-10": "Гордиенко Семен.docx",
  "is22b-11": "Еспаева Арина.docx",
  "is22b-12": "Ешпанов Булат.docx",
  "is22b-13": "Змагамбетов Алан.docx",
  "is22b-14": "Карасёв Кирилл.docx",
  "is22b-15": "Кенесарин Рамазан.docx",
  "is22b-16": "Марченко Савелий.docx",
  "is22b-17": "Пак Андрей.docx",
  "is22b-18": "Саин Батырхан.docx",
  "is22b-19": "Смагулов Руслан.docx",
  "is22b-20": "Смағұлов Ерасыл.docx",
  "is22b-21": "Темиргазиев Амирхан.docx",
  "is22b-22": "Тұрағалды Мирас.docx",
  "is22b-23": "Усенко Лия.docx",
};
const LINKED_STUDENT_DEFAULTS = {
  "is22b-13": {
    name: "Змагамбетов Алан Серикович",
    email: "alan.zma@scm.local",
    phone: "+7 777 210 13 13",
    address: "г. Кызылорда, ул. Абая, дом 13",
    status: "active",
    risk: "medium",
    note: "Активно участвует в спортивных и групповых мероприятиях.",
  },
  "is22b-15": {
    name: "Кенесарин Рамазан Айтжанұлы",
    email: "ramazan.ken@scm.local",
    phone: "+7 777 210 15 15",
    address: "г. Кызылорда, мкр. Сырдария, дом 15",
    status: "monitoring",
    risk: "medium",
    note: "Ответственный студент группы по учебной дисциплине и цифровым проектам.",
  },
};

const STUDENT_CARE_DEFAULTS = {
  "is22b-02": {
    familyStatus: "large",
    registrationType: "nonresident",
    customInfo: "Проверочный пример: студент из многодетной семьи, сельская прописка.",
  },
  "is22b-05": {
    familyStatus: "large",
    registrationType: "nonresident",
  },
  "is22b-08": {
    healthStatus: "disability",
    customInfo: "Требуется учитывать индивидуальные особенности здоровья при мероприятиях.",
  },
  "is22b-12": {
    accountingStatus: "college",
    remarks2526: "Систематические опоздания на кураторский час в 2025-2026 учебном году.",
  },
  "is22b-17": {
    orphanStatus: "care",
    customInfo: "Нужен отдельный контроль социального сопровождения.",
  },
  "is22b-18": {
    familyStatus: "large",
  },
  "is22b-19": {
    accountingStatus: "college",
    remarks2526: "Нужна поддержка по дисциплине и коммуникации с куратором.",
  },
  "is22b-20": {
    accountingStatus: "city",
    remarks2526: "Есть замечания по пропускам занятий без подтверждающих документов.",
    registrationType: "nonresident",
  },
  "is22b-21": {
    healthStatus: "disability",
    registrationType: "nonresident",
  },
  "is22b-22": {
    orphanStatus: "care",
  },
  "is22b-23": {
    familyStatus: "large",
  },
};

const STUDENT_STATUS_DEFS = [
  {
    key: "active",
    labels: { ru: "Активен", kz: "Белсенді", en: "Active" },
  },
  {
    key: "support",
    labels: { ru: "Нужна поддержка", kz: "Қолдау қажет", en: "Needs Support" },
  },
  {
    key: "monitoring",
    labels: { ru: "Под наблюдением", kz: "Бақылауда", en: "Under Monitoring" },
  },
];

const RISK_DEFS = [
  {
    key: "low",
    labels: { ru: "Обычное сопровождение", kz: "Қалыпты сүйемелдеу", en: "Regular Support" },
  },
  {
    key: "medium",
    labels: { ru: "Под наблюдением", kz: "Бақылауда", en: "Under Observation" },
  },
  {
    key: "high",
    labels: { ru: "На особом контроле", kz: "Ерекше бақылауда", en: "Special Attention" },
  },
];

const ACCOUNTING_STATUS_DEFS = [
  { key: "none", labels: { ru: "Не состоит на учете", kz: "Есепте тұрмайды", en: "Not Registered" } },
  { key: "college", labels: { ru: "Внутриколледжный учет", kz: "Колледжішілік есеп", en: "College Register" } },
  { key: "city", labels: { ru: "Городской учет", kz: "Қалалық есеп", en: "City Register" } },
];

const REMARK_STATUS_DEFS = [
  { key: "none", labels: { ru: "Замечаний нет", kz: "Ескерту жоқ", en: "No Remarks" } },
  { key: "has", labels: { ru: "Есть замечания", kz: "Ескерту бар", en: "Has Remarks" } },
];

const FAMILY_STATUS_DEFS = [
  { key: "standard", labels: { ru: "Обычная семья", kz: "Қалыпты отбасы", en: "Regular Family" } },
  { key: "large", labels: { ru: "Многодетная семья", kz: "Көпбалалы отбасы", en: "Large Family" } },
];

const HEALTH_STATUS_DEFS = [
  { key: "standard", labels: { ru: "Без ограничений", kz: "Шектеусіз", en: "No Restrictions" } },
  { key: "disability", labels: { ru: "Инвалидность", kz: "Мүгедектігі бар", en: "Disability" } },
];

const REGISTRATION_TYPE_DEFS = [
  { key: "urban", labels: { ru: "Городская прописка", kz: "Қалалық тіркеу", en: "Urban Registration" } },
  { key: "nonresident", labels: { ru: "Иногородняя прописка", kz: "Басқа елді мекендегі тіркеу", en: "Nonresident Registration" } },
];

const ORPHAN_STATUS_DEFS = [
  { key: "none", labels: { ru: "Статус отсутствует", kz: "Мәртебе жоқ", en: "No Special Status" } },
  { key: "care", labels: { ru: "Оставшийся без попечения родителей", kz: "Ата-анасының қамқорлығынсыз қалған", en: "Without Parental Care" } },
];

const CURATOR_MATERIALS = [
  {
    id: "group-report",
    tone: "blue",
    title: "Отчет по группе",
    subtitle: "Презентация по группе ИС22-4Б",
    description: "Итоговая презентация для защиты и демонстрации воспитательной работы группы.",
    files: [{ name: "Презентация отчета по группе", href: "materials/group-report/report-group-is22-4b.pptx", type: "PPTX" }],
  },
  {
    id: "year-report",
    tone: "green",
    title: "Годовой отчет",
    subtitle: "Учебный год 2025-2026",
    description: "Годовой учебный отчет по группе, результатам и сопровождающим материалам.",
    files: [{ name: "Годовой учебный отчет ИС22-4Б", href: "materials/year-report/year-report-is22-4b-2025-2026.docx", type: "DOCX" }],
  },
  {
    id: "performance",
    tone: "yellow",
    title: "Отчет по успеваемости",
    subtitle: "Посещаемость и учебная дисциплина",
    description: "Материал для контроля посещаемости студентов и учебной активности.",
    files: [{ name: "Учет посещаемости студентов", href: "materials/performance/attendance-performance.docx", type: "DOCX" }],
  },
  {
    id: "education-plan",
    tone: "blue",
    title: "План воспитательной работы",
    subtitle: "План куратора на год",
    description: "План воспитательной работы группы ИС22-4Б с основными направлениями и мероприятиями.",
    files: [{ name: "План воспитательной работы ИС22-4Б", href: "materials/education-plan/education-work-plan-is22-4b.docx", type: "DOCX" }],
  },
  {
    id: "class-hour",
    tone: "green",
    title: "Протокол классного часа",
    subtitle: "Разработка",
    description: "Документ по подготовке и проведению классного часа.",
    files: [{ name: "Протокол разработки классного часа", href: "materials/class-hour/class-hour-protocol.docx", type: "DOCX" }],
  },
  {
    id: "parent-meeting",
    tone: "yellow",
    title: "Родительское собрание",
    subtitle: "Материалы родительского собрания",
    description: "Файл с материалами и сведениями по родительскому собранию группы.",
    files: [{ name: "Родительское собрание", href: "materials/parent-meeting/parent-meeting.docx", type: "DOCX" }],
  },
  {
    id: "photo-report",
    tone: "blue",
    title: "Фотоотчет группы",
    subtitle: "Фото и описание мероприятий",
    description: "Фотоотчет по участию группы в мероприятиях и воспитательной работе.",
    files: [{ name: "Фотоотчет группы", href: "materials/photo-report/group-photo-report.docx", type: "DOCX" }],
  },
  {
    id: "culture-report",
    tone: "green",
    title: "Культурно-воспитательная работа",
    subtitle: "Архив фото и материалов",
    description: "ZIP-архив с фотографиями и материалами по культурно-воспитательной работе.",
    files: [{ name: "Отчет по культурно-воспитательной работе", href: "materials/culture-report/culture-education-report.zip", type: "ZIP" }],
  },
];

const EVENT_STATUS_DEFS = [
  {
    key: "planned",
    labels: { ru: "Запланировано", kz: "Жоспарланған", en: "Planned" },
  },
  {
    key: "in_progress",
    labels: { ru: "В процессе", kz: "Өтуде", en: "In Progress" },
  },
  {
    key: "completed",
    labels: { ru: "Завершено", kz: "Аяқталды", en: "Completed" },
  },
];

const FILE_STATUS_DEFS = [
  {
    key: "open",
    labels: { ru: "Открыто", kz: "Ашық", en: "Open" },
  },
  {
    key: "work",
    labels: { ru: "В работе", kz: "Жұмыста", en: "In Work" },
  },
  {
    key: "archive",
    labels: { ru: "Архив", kz: "Мұрағат", en: "Archive" },
  },
];

const ENTRY_TYPE_DEFS = {
  achievement: {
    labels: { ru: "Достижение", kz: "Жетістік", en: "Achievement" },
    icon: "✅",
  },
  violation: {
    labels: { ru: "Нарушение", kz: "Бұзушылық", en: "Violation" },
    icon: "⚠️",
  },
};

const ENTRY_CATEGORY_DEFS = {
  achievement: [
    { key: "olympiad", labels: { ru: "Олимпиада", kz: "Олимпиада", en: "Olympiad" } },
    { key: "sport", labels: { ru: "Спорт", kz: "Спорт", en: "Sport" } },
    { key: "volunteering", labels: { ru: "Волонтерство", kz: "Волонтерлік", en: "Volunteering" } },
    { key: "science", labels: { ru: "Наука", kz: "Ғылым", en: "Science" } },
    { key: "creativity", labels: { ru: "Творчество", kz: "Шығармашылық", en: "Creativity" } },
    { key: "social", labels: { ru: "Общественная активность", kz: "Қоғамдық белсенділік", en: "Community Activity" } },
    { key: "other", labels: { ru: "Другое", kz: "Басқа", en: "Other" } },
  ],
  violation: [
    { key: "tardiness", labels: { ru: "Опоздание", kz: "Кешігу", en: "Tardiness" } },
    { key: "absence", labels: { ru: "Пропуск занятий", kz: "Сабақ босату", en: "Absence" } },
    { key: "discipline", labels: { ru: "Нарушение дисциплины", kz: "Тәртіп бұзу", en: "Discipline Violation" } },
    { key: "charter", labels: { ru: "Несоблюдение устава", kz: "Жарғыны сақтамау", en: "Charter Violation" } },
    { key: "other", labels: { ru: "Другое", kz: "Басқа", en: "Other" } },
  ],
};

const EVENT_CATEGORY_DEFS = [
  { key: "patriotic", labels: { ru: "Патриотическое", kz: "Патриоттық", en: "Patriotic" } },
  { key: "prevention", labels: { ru: "Профилактика", kz: "Профилактика", en: "Prevention" } },
  { key: "volunteering", labels: { ru: "Волонтерство", kz: "Волонтерлік", en: "Volunteering" } },
  { key: "culture", labels: { ru: "Культура", kz: "Мәдениет", en: "Culture" } },
  { key: "sport", labels: { ru: "Спорт", kz: "Спорт", en: "Sport" } },
  { key: "science", labels: { ru: "Наука", kz: "Ғылым", en: "Science" } },
  { key: "career", labels: { ru: "Профориентация", kz: "Кәсіби бағдар", en: "Career Guidance" } },
];

const ROLE_LABELS = {
  curator: { ru: "Куратор", kz: "Куратор", en: "Curator" },
  student: { ru: "Студент", kz: "Студент", en: "Student" },
};

const ACCOUNT_ROLES = ["admin", "college_admin", "curator", "student"];
const STATE_WRITE_ROLES = ["admin", "curator", "student"];

const ENTRY_CATEGORY_LIST = [...ENTRY_CATEGORY_DEFS.achievement, ...ENTRY_CATEGORY_DEFS.violation];
const STUDENT_STATUS_MAP = mapDefs(STUDENT_STATUS_DEFS);
const RISK_MAP = mapDefs(RISK_DEFS);
const ACCOUNTING_STATUS_MAP = mapDefs(ACCOUNTING_STATUS_DEFS);
const REMARK_STATUS_MAP = mapDefs(REMARK_STATUS_DEFS);
const FAMILY_STATUS_MAP = mapDefs(FAMILY_STATUS_DEFS);
const HEALTH_STATUS_MAP = mapDefs(HEALTH_STATUS_DEFS);
const REGISTRATION_TYPE_MAP = mapDefs(REGISTRATION_TYPE_DEFS);
const ORPHAN_STATUS_MAP = mapDefs(ORPHAN_STATUS_DEFS);
const EVENT_STATUS_MAP = mapDefs(EVENT_STATUS_DEFS);
const FILE_STATUS_MAP = mapDefs(FILE_STATUS_DEFS);
const EVENT_CATEGORY_MAP = mapDefs(EVENT_CATEGORY_DEFS);
const ENTRY_CATEGORY_MAP = mapDefs(ENTRY_CATEGORY_LIST);

const TEXT = {
  ru: {
    "auth.brand": "Вход в систему воспитательной работы",
    "auth.title": "Выберите профиль и войдите",
    "auth.note": "Доступны 5 демо-профилей: администратор, администрация колледжа, куратор и два студента. Новые аккаунты создаёт администратор, публичная регистрация отключена.",
    "auth.profile": "Профиль",
    "auth.email": "Email",
    "view.yearplan.title": "План на учебный год",
  "view.yearplan.subtitle": "Цели и задачи по месяцам",
  "auth.password": "Пароль",
    "auth.login": "Войти",
    "auth.demoTitle": "Данные для входа",
    "auth.sideTitle": "Что доступно после входа",
    "auth.sideLine1": "Куратор управляет журналом, студентами, мероприятиями и отчетами.",
    "auth.sideLine2": "Студенты видят свои личные данные, записи и мероприятия группы.",
    "auth.sideLine3": "Изменения сохраняются на сервере Node.js в базе SQLite и кэшируются в браузере.",
    "auth.clickProfile": "Нажмите на карточку профиля, чтобы сразу открыть систему.",
    "auth.enterProfile": "Войти в профиль",
    "auth.pickFirst": "Сначала выберите один из трех профилей.",
    "auth.placeholderName": "Сначала выберите профиль",
    "auth.placeholderEmail": "Будет заполнено автоматически",
    "auth.loginSuccess": "Вход выполнен.",
    "auth.loginFailed": "Неверный пароль.",
    "auth.loggedOut": "Вы вышли из системы.",
    "nav.main": "Основное",
    "nav.analytics": "Аналитика",
    "nav.settings": "Настройки",
    "nav.journal": "Журнал записей",
    "nav.students": "Студенты",
    "nav.events": "Мероприятия",
    "nav.stats": "Статистика",
    "nav.reports": "Отчеты",
    "nav.settingsItem": "Параметры",
    "group.all": "Все группы",
    "theme.light": "Светлая тема",
    "theme.dark": "Темная тема",
    "action.addEntry": "Добавить запись",
    "action.addStudent": "Добавить студента",
    "action.addEvent": "Добавить мероприятие",
    "action.exportJournalCsv": "Экспорт CSV",
    "action.exportStudentsCsv": "Студенты CSV",
    "action.exportJson": "Экспорт JSON",
    "action.openReports": "К отчету",
    "action.downloadTxt": "Скачать TXT",
    "action.print": "Печать",
    "action.generateAiReport": "ИИ-отчет",
    "action.refreshAiReport": "Обновить ИИ-отчет",
    "action.viewPersonalFile": "Посмотреть полное личное дело",
    "action.noPersonalFile": "Личное дело Word не прикреплено",
    "action.aiStudent": "ИИ-анализ студента",
    "view.journal.title": "Журнал достижений и нарушений",
    "view.journal.subtitle": "Фиксация записей, поиск по журналу и история воспитательной работы.",
    "view.students.title": "Реестр студентов",
    "view.students.subtitle": "Карточки обучающихся, личные дела и сопровождение.",
    "view.events.title": "Мероприятия воспитательной работы",
    "view.events.subtitle": "Планирование мероприятий по группам и направлениям.",
    "view.stats.title": "Статистика и аналитика",
    "view.stats.subtitle": "Сводные показатели по группам, студентам и событиям.",
    "view.reports.title": "Отчеты",
    "view.reports.subtitle": "Готовая сводка для куратора и внутренней отчетности.",
    "view.settings.title": "Параметры системы",
    "view.settings.subtitle": "Профиль системы, импорт и резервное копирование.",
    "filter.label": "Фильтр:",
    "filter.all": "Все",
    "filter.achievements": "Достижения",
    "filter.violations": "Нарушения",
    "filter.allCategories": "Все категории",
    "filter.allStatuses": "Все статусы",
    "filter.allRisks": "Все уровни риска",
    "search.journal": "Поиск по студенту, категории, описанию",
    "search.students": "Поиск по ФИО, группе, личному делу",
    "search.events": "Поиск по названию, описанию, ответственному",
    "table.student": "Студент",
    "table.type": "Тип",
    "table.category": "Категория",
    "table.description": "Описание",
    "table.points": "Баллы",
    "table.date": "Дата",
    "table.event": "Мероприятие",
    "table.group": "Группа",
    "table.curator": "Куратор",
    "table.contacts": "Контакты",
    "table.status": "Статус",
    "table.risk": "Риск",
    "table.balance": "Баланс",
    "empty.journal": "Записей не найдено",
    "empty.students": "Студенты не найдены",
    "empty.events": "Мероприятия не найдены",
    "empty.chart": "Недостаточно данных для отображения.",
    "empty.top": "Нет данных для рейтинга.",
    "empty.focus": "Студенты зоны внимания отсутствуют.",
    "button.cancel": "Отмена",
    "button.save": "Сохранить",
    "button.logout": "Выйти",
    "heading.students": "Реестр студентов",
    "heading.studentsText": "Карточки студентов и личные дела группы.",
    "heading.events": "Мероприятия воспитательной работы",
    "heading.eventsText": "Календарь, ответственные, охват и статус исполнения.",
    "heading.groupBalance": "Баланс по группам",
    "heading.groupBalanceText": "Сумма баллов достижений и нарушений.",
    "heading.categories": "Категории записей",
    "heading.categoriesText": "Что чаще попадает в журнал.",
    "heading.curators": "Нагрузка кураторов",
    "heading.curatorsText": "Количество студентов по кураторам.",
    "heading.months": "Активность по месяцам",
    "heading.monthsText": "Сколько записей внесено по месяцам.",
    "heading.topStudents": "Топ студентов",
    "heading.topStudentsText": "Лидеры по положительному балансу.",
    "heading.attention": "Зона сопровождения",
    "heading.attentionText": "Студенты, которым нужно внимание.",
    "heading.report": "Сводный отчет",
    "heading.reportGenerated": "Отчет формируется автоматически по текущему срезу.",
    "heading.reportHighlights": "Ключевые выводы",
    "heading.reportFocus": "Зона внимания",
    "heading.reportEvents": "Мероприятия и активность",
    "heading.reportText": "Текст отчета",
    "heading.reportAi": "ИИ-отчет по группе",
    "heading.profile": "Профиль системы",
    "heading.profileText": "Используется в шапке интерфейса и отчетах.",
    "heading.storage": "Данные и резервирование",
    "heading.storageText": "Импорт, экспорт, серверная база SQLite и локальный кэш браузера.",
    "heading.accessProfiles": "Доступы управляются администратором",
    "heading.accessProfilesText": "В этом разделе больше нет удаления профилей. Используйте вкладку администратора для работы с аккаунтами.",
    "label.collegeName": "Название колледжа",
    "label.curatorName": "Ответственный куратор",
    "label.curatorRole": "Должность",
    "label.semester": "Период",
    "label.reportNote": "Примечание к отчету",
    "button.saveProfile": "Сохранить профиль",
    "button.exportJson": "Экспорт JSON",
    "button.exportCsv": "Экспорт CSV журнала",
    "button.exportStudentsCsv": "Экспорт CSV студентов",
    "button.importJson": "Импорт JSON",
    "button.restoreDemo": "Восстановить демо-данные",
    "button.clearStorage": "Очистить кэш браузера",
    "button.deleteProfile": "Удалить профиль",
    "modal.entry.new": "Новая запись",
    "modal.entry.edit": "Редактировать запись",
    "modal.student.new": "Новое личное дело",
    "modal.student.edit": "Редактировать личное дело",
    "modal.event.new": "Новое мероприятие",
    "modal.event.edit": "Редактировать мероприятие",
    "modal.ai.title": "ИИ-анализ студента",
    "modal.ai.loading": "ИИ анализирует данные студента...",
    "modal.ai.placeholder": "Здесь появятся рекомендации куратора.",
    "label.entryStudent": "Студент",
    "label.entryCategory": "Категория",
    "label.entryDescription": "Описание",
    "label.entryPoints": "Баллы",
    "label.entryDate": "Дата",
    "label.entryEvent": "Мероприятие",
    "label.entryMeasure": "Принятые меры или комментарий",
    "placeholder.entryDescription": "Краткое описание события",
    "placeholder.entryMeasure": "Например: беседа, уведомление родителей, поручение куратору",
    "label.studentName": "ФИО",
    "label.studentGroup": "Группа",
    "label.studentCurator": "Куратор",
    "label.studentPhone": "Телефон",
    "label.studentParent": "Контакт родителя",
    "label.studentEmail": "Email",
    "label.studentBirthDate": "Дата рождения",
    "label.studentFileNumber": "Номер личного дела",
    "label.studentFileStatus": "Статус дела",
    "label.personalFile": "Файл личного дела",
    "label.studentStatus": "Статус сопровождения",
    "label.studentRisk": "Уровень риска",
    "label.studentAddress": "Адрес",
    "label.studentNote": "Комментарий",
    "label.eventTitle": "Название мероприятия",
    "label.eventGroup": "Группа",
    "label.eventCategory": "Категория",
    "label.eventDate": "Дата",
    "label.eventStatus": "Статус",
    "label.eventOwner": "Ответственный",
    "label.eventParticipants": "Количество участников",
    "label.eventDescription": "Описание",
    "toast.savedEntry": "Запись сохранена.",
    "toast.deletedEntry": "Запись удалена.",
    "toast.savedStudent": "Личное дело сохранено.",
    "toast.deletedStudent": "Студент удален.",
    "toast.savedEvent": "Мероприятие сохранено.",
    "toast.deletedEvent": "Мероприятие удалено.",
    "toast.aiReady": "ИИ-анализ готов.",
    "toast.aiGroupReady": "ИИ-отчет по группе готов.",
    "toast.savedProfile": "Профиль системы сохранен.",
    "toast.deletedProfile": "Профиль удален.",
    "toast.deletedOwnProfile": "Профиль удален. Выполнен выход из системы.",
    "toast.imported": "JSON успешно импортирован.",
    "toast.restored": "Демо-данные восстановлены.",
    "toast.cleared": "Локальный кэш браузера очищен.",
    "toast.required": "Заполните обязательные поля.",
    "toast.linkedStudent": "Нельзя удалить студента, к которому привязан профиль входа.",
    "toast.noStudents": "Сначала добавьте студентов в выбранный срез.",
    "toast.noAccount": "Выберите профиль для входа.",
    "confirm.deleteEntry": "Удалить эту запись?",
    "confirm.deleteStudent": "Удалить это личное дело?",
    "confirm.deleteEvent": "Удалить это мероприятие?",
    "confirm.deleteProfile": "Удалить профиль {name}? После этого вход по паролю для него станет недоступен.",
    "confirm.restoreDemo": "Восстановить демо-данные и заменить текущие изменения?",
    "confirm.clearStorage": "Очистить локальный кэш браузера и заново загрузить данные с сервера?",
    "page.info": "Показано {from}-{to} из {total}",
    "page.infoEmpty": "Показано 0-0 из 0",
    "report.scope": "Срез: {group}",
    "report.generated": "Дата формирования: {date}",
    "report.metrics": "Ключевые показатели",
    "report.focus": "Студенты зоны внимания",
    "report.events": "Мероприятия",
    "report.noEvents": "Мероприятий в текущем срезе нет.",
    "report.noFocus": "Критических случаев не выявлено.",
    "report.aiPlaceholder": "Нажмите кнопку «ИИ-отчет», чтобы сформировать аналитическую сводку по текущему срезу.",
    "report.aiStale": "ИИ-отчет был сформирован для другого среза. Обновите его для текущей группы.",
    "report.aiMeta": "Срез: {group} · Модель: {model} · Сформирован: {date}",
    "settings.account": "Активный профиль",
    "settings.language": "Язык",
    "settings.theme": "Тема",
    "settings.students": "Студентов",
    "settings.entries": "Записей журнала",
    "settings.events": "Мероприятий",
    "settings.storage": "Хранение",
    "settings.storageValue": "Node.js API, SQLite и локальный кэш",
    "settings.profileProtected": "Демо-профиль",
    "settings.profileRemovable": "Дополнительный профиль",
    "settings.profileCurrent": "Текущий вход",
    "settings.profileDeleteNote": "Удаление уберет профиль входа с сайта и из базы SQLite.",
    "settings.profileProtectedNote": "Этот профиль встроен в демо-режим и недоступен для удаления.",
    "misc.notLinked": "Без привязки",
    "misc.noEvent": "Без мероприятия",
    "misc.noDescription": "Описание не указано",
    "misc.noMeasure": "Не указано",
    "misc.noContacts": "Контакты не заполнены",
    "misc.fileLabel": "Личное дело",
    "misc.balanceLeader": "Лучший баланс",
    "misc.studentsInScope": "Студентов в срезе",
    "misc.recordsInScope": "Записей в срезе",
    "misc.events": "Мероприятий",
    "misc.completedEvents": "Завершенные мероприятия",
    "misc.highRisk": "Высокий риск",
    "misc.participants": "Участников",
    "misc.personalFileCreated": "Личное дело заведено. Требуется актуализировать контакты и индивидуальный план сопровождения.",
  },
  kz: {
    "auth.brand": "Тәрбие жұмысы жүйесіне кіру",
    "auth.title": "Профильді таңдап, жүйеге кіріңіз",
    "auth.note": "5 демо-профиль қолжетімді: әкімші, колледж әкімшілігі, куратор және екі студент. Жаңа аккаунттарды әкімші жасайды, ашық тіркелу өшірілген.",
    "auth.profile": "Профиль",
    "auth.email": "Email",
    "auth.password": "Құпиясөз",
    "auth.login": "Кіру",
    "auth.demoTitle": "Кіру деректері",
    "auth.sideTitle": "Кіргеннен кейін қолжетімді",
    "auth.sideLine1": "Куратор журналды, студенттерді, іс-шараларды және есептерді басқарады.",
    "auth.sideLine2": "Студенттер өз деректерін, жазбаларын және топ іс-шараларын көреді.",
    "auth.sideLine3": "Өзгерістер Node.js серверіндегі SQLite базасында сақталып, браузерде кэштеледі.",
    "auth.clickProfile": "Жүйеге бірден кіру үшін профиль картасын басыңыз.",
    "auth.enterProfile": "Профильге кіру",
    "auth.pickFirst": "Алдымен үш профильдің бірін таңдаңыз.",
    "auth.placeholderName": "Алдымен профиль таңдаңыз",
    "auth.placeholderEmail": "Автоматты түрде толтырылады",
    "auth.loginSuccess": "Жүйеге кіру сәтті өтті.",
    "auth.loginFailed": "Құпиясөз қате.",
    "auth.loggedOut": "Жүйеден шықтыңыз.",
    "nav.main": "Негізгі",
    "nav.analytics": "Талдау",
    "nav.settings": "Баптаулар",
    "nav.journal": "Жазбалар журналы",
    "nav.students": "Студенттер",
    "nav.events": "Іс-шаралар",
    "nav.stats": "Статистика",
    "nav.reports": "Есептер",
    "nav.settingsItem": "Параметрлер",
    "group.all": "Барлық топтар",
    "theme.light": "Жарық тақырып",
    "theme.dark": "Қараңғы тақырып",
    "action.addEntry": "Жазба қосу",
    "action.addStudent": "Студент қосу",
    "action.addEvent": "Іс-шара қосу",
    "action.exportJournalCsv": "CSV экспорт",
    "action.exportStudentsCsv": "Студенттер CSV",
    "action.exportJson": "JSON экспорт",
    "action.openReports": "Есепке өту",
    "action.downloadTxt": "TXT жүктеу",
    "action.print": "Басып шығару",
    "action.generateAiReport": "ИИ-есеп",
    "action.refreshAiReport": "ИИ-есепті жаңарту",
    "action.viewPersonalFile": "Толық жеке істі қарау",
    "action.noPersonalFile": "Word жеке ісі тіркелмеген",
    "action.aiStudent": "Студентке ИИ-талдау",
    "view.journal.title": "Жетістік пен бұзушылық журналы",
    "view.journal.subtitle": "Жазбаларды тіркеу және тәрбие жұмысының тарихы.",
    "view.students.title": "Студенттер тізімі",
    "view.students.subtitle": "Студент карталары, жеке істер және сүйемелдеу.",
    "view.events.title": "Тәрбие жұмысы іс-шаралары",
    "view.events.subtitle": "Топтар мен бағыттар бойынша жоспарлау.",
    "view.stats.title": "Статистика және талдау",
    "view.stats.subtitle": "Топтар, студенттер және оқиғалар бойынша жиынтық көрсеткіштер.",
    "view.reports.title": "Есептер",
    "view.reports.subtitle": "Куратор мен ішкі есепке арналған дайын қорытынды.",
    "view.settings.title": "Жүйе параметрлері",
    "view.settings.subtitle": "Жүйе профилі, импорт және сақтық көшіру.",
    "filter.label": "Сүзгі:",
    "filter.all": "Барлығы",
    "filter.achievements": "Жетістіктер",
    "filter.violations": "Бұзушылықтар",
    "filter.allCategories": "Барлық санаттар",
    "filter.allStatuses": "Барлық мәртебелер",
    "filter.allRisks": "Барлық тәуекелдер",
    "search.journal": "Студент, санат, сипаттама бойынша іздеу",
    "search.students": "Аты-жөні, тобы, жеке ісі бойынша іздеу",
    "search.events": "Атауы, сипаттамасы, жауаптысы бойынша іздеу",
    "table.student": "Студент",
    "table.type": "Түрі",
    "table.category": "Санат",
    "table.description": "Сипаттама",
    "table.points": "Ұпай",
    "table.date": "Күні",
    "table.event": "Іс-шара",
    "table.group": "Топ",
    "table.curator": "Куратор",
    "table.contacts": "Байланыс",
    "table.status": "Мәртебе",
    "table.risk": "Тәуекел",
    "table.balance": "Баланс",
    "empty.journal": "Жазбалар табылмады",
    "empty.students": "Студенттер табылмады",
    "empty.events": "Іс-шаралар табылмады",
    "empty.chart": "Көрсетуге дерек жеткіліксіз.",
    "empty.top": "Рейтингке дерек жоқ.",
    "empty.focus": "Назар аймағындағы студенттер жоқ.",
    "button.cancel": "Бас тарту",
    "button.save": "Сақтау",
    "button.logout": "Шығу",
    "heading.students": "Студенттер тізімі",
    "heading.studentsText": "Студент карталары мен жеке істер.",
    "heading.events": "Тәрбие іс-шаралары",
    "heading.eventsText": "Күнтізбе, жауаптылар және орындалу мәртебесі.",
    "heading.groupBalance": "Топтар балансы",
    "heading.groupBalanceText": "Жетістіктер мен бұзушылықтар ұпайының жиынтығы.",
    "heading.categories": "Жазба санаттары",
    "heading.categoriesText": "Журналға жиі түсетін себептер.",
    "heading.curators": "Куратор жүктемесі",
    "heading.curatorsText": "Кураторлар бойынша студенттер саны.",
    "heading.months": "Айлық белсенділік",
    "heading.monthsText": "Айлар бойынша енгізілген жазбалар саны.",
    "heading.topStudents": "Үздік студенттер",
    "heading.topStudentsText": "Оң баланс көшбасшылары.",
    "heading.attention": "Сүйемелдеу аймағы",
    "heading.attentionText": "Назар аударуды қажет ететін студенттер.",
    "heading.report": "Жиынтық есеп",
    "heading.reportGenerated": "Есеп ағымдағы кесінді бойынша автоматты қалыптасады.",
    "heading.reportHighlights": "Негізгі қорытындылар",
    "heading.reportFocus": "Назар аймағы",
    "heading.reportEvents": "Іс-шаралар мен белсенділік",
    "heading.reportText": "Есеп мәтіні",
    "heading.reportAi": "Топ бойынша ИИ-есеп",
    "heading.profile": "Жүйе профилі",
    "heading.profileText": "Интерфейс тақырыбында және есептерде қолданылады.",
    "heading.storage": "Деректер және сақтық көшіру",
    "heading.storageText": "Импорт, экспорт, серверлік SQLite базасы және браузер кэші.",
    "heading.accessProfiles": "Қолжетімділікті әкімші басқарады",
    "heading.accessProfilesText": "Бұл бөлімде профильдерді жою жоқ. Аккаунттармен жұмыс істеу үшін әкімші бөліміне өтіңіз.",
    "label.collegeName": "Колледж атауы",
    "label.curatorName": "Жауапты куратор",
    "label.curatorRole": "Лауазым",
    "label.semester": "Кезең",
    "label.reportNote": "Есепке ескерту",
    "button.saveProfile": "Профильді сақтау",
    "button.exportJson": "JSON экспорт",
    "button.exportCsv": "Журнал CSV экспорт",
    "button.exportStudentsCsv": "Студенттер CSV экспорт",
    "button.importJson": "JSON импорт",
    "button.restoreDemo": "Демо-деректерді қалпына келтіру",
    "button.clearStorage": "Браузер кэшін тазалау",
    "button.deleteProfile": "Профильді жою",
    "modal.entry.new": "Жаңа жазба",
    "modal.entry.edit": "Жазбаны өңдеу",
    "modal.student.new": "Жаңа жеке іс",
    "modal.student.edit": "Жеке істі өңдеу",
    "modal.event.new": "Жаңа іс-шара",
    "modal.event.edit": "Іс-шараны өңдеу",
    "modal.ai.title": "Студентке ИИ-талдау",
    "modal.ai.loading": "ИИ студент деректерін талдап жатыр...",
    "modal.ai.placeholder": "Мұнда кураторға арналған ұсыныстар пайда болады.",
    "label.entryStudent": "Студент",
    "label.entryCategory": "Санат",
    "label.entryDescription": "Сипаттама",
    "label.entryPoints": "Ұпай",
    "label.entryDate": "Күні",
    "label.entryEvent": "Іс-шара",
    "label.entryMeasure": "Қабылданған шаралар немесе түсініктеме",
    "placeholder.entryDescription": "Оқиғаның қысқаша сипаттамасы",
    "placeholder.entryMeasure": "Мысалы: әңгіме, ата-анамен байланыс, қосымша бақылау",
    "label.studentName": "Аты-жөні",
    "label.studentGroup": "Топ",
    "label.studentCurator": "Куратор",
    "label.studentPhone": "Телефон",
    "label.studentParent": "Ата-ана байланысы",
    "label.studentEmail": "Email",
    "label.studentBirthDate": "Туған күні",
    "label.studentFileNumber": "Жеке іс нөмірі",
    "label.studentFileStatus": "Іс мәртебесі",
    "label.personalFile": "Жеке іс файлы",
    "label.studentStatus": "Сүйемелдеу мәртебесі",
    "label.studentRisk": "Тәуекел деңгейі",
    "label.studentAddress": "Мекенжай",
    "label.studentNote": "Түсініктеме",
    "label.eventTitle": "Іс-шара атауы",
    "label.eventGroup": "Топ",
    "label.eventCategory": "Санат",
    "label.eventDate": "Күні",
    "label.eventStatus": "Мәртебе",
    "label.eventOwner": "Жауапты",
    "label.eventParticipants": "Қатысушылар саны",
    "label.eventDescription": "Сипаттама",
    "toast.savedEntry": "Жазба сақталды.",
    "toast.deletedEntry": "Жазба жойылды.",
    "toast.savedStudent": "Жеке іс сақталды.",
    "toast.deletedStudent": "Студент жойылды.",
    "toast.savedEvent": "Іс-шара сақталды.",
    "toast.deletedEvent": "Іс-шара жойылды.",
    "toast.aiReady": "ИИ-талдау дайын.",
    "toast.aiGroupReady": "Топ бойынша ИИ-есеп дайын.",
    "toast.savedProfile": "Жүйе профилі сақталды.",
    "toast.deletedProfile": "Профиль жойылды.",
    "toast.deletedOwnProfile": "Профиль жойылды. Жүйеден шығу орындалды.",
    "toast.imported": "JSON сәтті импортталды.",
    "toast.restored": "Демо-деректер қалпына келтірілді.",
    "toast.cleared": "Браузердің жергілікті кэші тазартылды.",
    "toast.required": "Міндетті өрістерді толтырыңыз.",
    "toast.linkedStudent": "Кіру профиліне байланысқан студентті жоюға болмайды.",
    "toast.noStudents": "Алдымен таңдалған кесіндіге студент қосыңыз.",
    "toast.noAccount": "Кіру үшін профиль таңдаңыз.",
    "confirm.deleteEntry": "Осы жазбаны жою керек пе?",
    "confirm.deleteStudent": "Осы жеке істі жою керек пе?",
    "confirm.deleteEvent": "Осы іс-шараны жою керек пе?",
    "confirm.deleteProfile": "{name} профилін жою керек пе? Осыдан кейін ол құпиясөзбен кіре алмайды.",
    "confirm.restoreDemo": "Демо-деректерді қалпына келтіріп, ағымдағы өзгерістерді ауыстыру керек пе?",
    "confirm.clearStorage": "Браузер кэшін тазалап, деректерді серверден қайта жүктеу керек пе?",
    "page.info": "{from}-{to} / {total} көрсетілді",
    "page.infoEmpty": "0-0 / 0 көрсетілді",
    "report.scope": "Кесінді: {group}",
    "report.generated": "Қалыптасқан күні: {date}",
    "report.metrics": "Негізгі көрсеткіштер",
    "report.focus": "Назардағы студенттер",
    "report.events": "Іс-шаралар",
    "report.noEvents": "Ағымдағы кесіндіде іс-шаралар жоқ.",
    "report.noFocus": "Сындарлы жағдайлар анықталмады.",
    "report.aiPlaceholder": "Ағымдағы кесінді бойынша аналитикалық қорытынды алу үшін «ИИ-есеп» батырмасын басыңыз.",
    "report.aiStale": "ИИ-есеп басқа кесінді үшін құрылған. Ағымдағы топ үшін оны жаңартыңыз.",
    "report.aiMeta": "Кесінді: {group} · Модель: {model} · Құрылған уақыты: {date}",
    "settings.account": "Белсенді профиль",
    "settings.language": "Тіл",
    "settings.theme": "Тақырып",
    "settings.students": "Студент",
    "settings.entries": "Журнал жазбалары",
    "settings.events": "Іс-шаралар",
    "settings.storage": "Сақтау",
    "settings.storageValue": "Node.js API, SQLite және жергілікті кэш",
    "settings.profileProtected": "Демо-профиль",
    "settings.profileRemovable": "Қосымша профиль",
    "settings.profileCurrent": "Ағымдағы кіру",
    "settings.profileDeleteNote": "Жою профильді сайттан және SQLite базасынан алып тастайды.",
    "settings.profileProtectedNote": "Бұл профиль демо-режимге кірістірілген және оны жоюға болмайды.",
    "misc.notLinked": "Байланыссыз",
    "misc.noEvent": "Іс-шарасыз",
    "misc.noDescription": "Сипаттама көрсетілмеген",
    "misc.noMeasure": "Көрсетілмеген",
    "misc.noContacts": "Байланыстар толтырылмаған",
    "misc.fileLabel": "Жеке іс",
    "misc.balanceLeader": "Ең жақсы баланс",
    "misc.studentsInScope": "Кесіндідегі студенттер",
    "misc.recordsInScope": "Кесіндідегі жазбалар",
    "misc.events": "Іс-шаралар",
    "misc.completedEvents": "Аяқталған іс-шаралар",
    "misc.highRisk": "Жоғары тәуекел",
    "misc.participants": "Қатысушы",
    "misc.personalFileCreated": "Жеке іс ашылды. Байланыстар мен жеке сүйемелдеу жоспарын нақтылау қажет.",
  },
  en: {
    "auth.brand": "Educational Work System Sign In",
    "auth.title": "Choose a profile and sign in",
    "auth.note": "Five demo profiles are available: administrator, college administration, curator, and two students. New accounts are created by the administrator; public registration is disabled.",
    "auth.profile": "Profile",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.login": "Sign In",
    "auth.demoTitle": "Login credentials",
    "auth.sideTitle": "What you can do after sign-in",
    "auth.sideLine1": "The curator manages the journal, students, events, and reports.",
    "auth.sideLine2": "Students can view their own data, records, and group events.",
    "auth.sideLine3": "Changes are saved on the Node.js server in SQLite and cached in the browser.",
    "auth.clickProfile": "Click a profile card to open the system immediately.",
    "auth.enterProfile": "Open Profile",
    "auth.pickFirst": "Select one of the three profiles first.",
    "auth.placeholderName": "Choose a profile first",
    "auth.placeholderEmail": "Filled automatically",
    "auth.loginSuccess": "Signed in successfully.",
    "auth.loginFailed": "Incorrect password.",
    "auth.loggedOut": "Signed out.",
    "nav.main": "Main",
    "nav.analytics": "Analytics",
    "nav.settings": "Settings",
    "nav.journal": "Journal",
    "nav.students": "Students",
    "nav.events": "Events",
    "nav.stats": "Statistics",
    "nav.reports": "Reports",
    "nav.settingsItem": "Settings",
    "group.all": "All groups",
    "theme.light": "Light Theme",
    "theme.dark": "Dark Theme",
    "action.addEntry": "Add Record",
    "action.addStudent": "Add Student",
    "action.addEvent": "Add Event",
    "action.exportJournalCsv": "Export CSV",
    "action.exportStudentsCsv": "Students CSV",
    "action.exportJson": "Export JSON",
    "action.openReports": "Open Report",
    "action.downloadTxt": "Download TXT",
    "action.print": "Print",
    "action.generateAiReport": "AI report",
    "action.refreshAiReport": "Refresh AI report",
    "action.viewPersonalFile": "View full personal file",
    "action.noPersonalFile": "Word personal file is not attached",
    "action.aiStudent": "AI student analysis",
    "view.journal.title": "Achievements and Violations Journal",
    "view.journal.subtitle": "Track records, search the journal, and manage educational work history.",
    "view.students.title": "Student Registry",
    "view.students.subtitle": "Student cards, personal files, and support tracking.",
    "view.events.title": "Educational Events",
    "view.events.subtitle": "Plan events by groups and focus areas.",
    "view.stats.title": "Statistics and Analytics",
    "view.stats.subtitle": "Summary indicators for groups, students, and activity.",
    "view.reports.title": "Reports",
    "view.reports.subtitle": "Ready summary for curator reporting and internal review.",
    "view.settings.title": "System Settings",
    "view.settings.subtitle": "System profile, import, and backup tools.",
    "filter.label": "Filter:",
    "filter.all": "All",
    "filter.achievements": "Achievements",
    "filter.violations": "Violations",
    "filter.allCategories": "All categories",
    "filter.allStatuses": "All statuses",
    "filter.allRisks": "All risks",
    "search.journal": "Search by student, category, description",
    "search.students": "Search by name, group, personal file",
    "search.events": "Search by title, description, owner",
    "table.student": "Student",
    "table.type": "Type",
    "table.category": "Category",
    "table.description": "Description",
    "table.points": "Points",
    "table.date": "Date",
    "table.event": "Event",
    "table.group": "Group",
    "table.curator": "Curator",
    "table.contacts": "Contacts",
    "table.status": "Status",
    "table.risk": "Risk",
    "table.balance": "Balance",
    "empty.journal": "No records found",
    "empty.students": "No students found",
    "empty.events": "No events found",
    "empty.chart": "Not enough data to display.",
    "empty.top": "No ranking data available.",
    "empty.focus": "No students currently need attention.",
    "button.cancel": "Cancel",
    "button.save": "Save",
    "button.logout": "Logout",
    "heading.students": "Student registry",
    "heading.studentsText": "Student cards and personal files.",
    "heading.events": "Educational events",
    "heading.eventsText": "Calendar, owners, attendance, and completion status.",
    "heading.groupBalance": "Balance by group",
    "heading.groupBalanceText": "Total points from achievements and violations.",
    "heading.categories": "Record categories",
    "heading.categoriesText": "Most common journal reasons.",
    "heading.curators": "Curator load",
    "heading.curatorsText": "Number of students per curator.",
    "heading.months": "Monthly activity",
    "heading.monthsText": "How many records were added by month.",
    "heading.topStudents": "Top students",
    "heading.topStudentsText": "Leaders by positive balance.",
    "heading.riskOverview": "Automatic risk assessment",
    "heading.riskOverviewText": "Risk signals for the current group and reasons for support.",
    "heading.attention": "Support focus",
    "heading.attentionText": "Students who need attention.",
    "heading.report": "Summary report",
    "heading.reportGenerated": "The report is generated automatically for the current scope.",
    "heading.reportHighlights": "Key findings",
    "heading.reportFocus": "Attention zone",
    "heading.reportEvents": "Events and activity",
    "heading.reportText": "Report text",
    "heading.reportAi": "AI group report",
    "heading.profile": "System profile",
    "heading.profileText": "Used in the interface header and reports.",
    "heading.storage": "Data and backup",
    "heading.storageText": "Import, export, SQLite server storage, and local browser cache.",
    "heading.accessProfiles": "Access is managed by the administrator",
    "heading.accessProfilesText": "Profile deletion is no longer available here. Use the administrator tab to manage accounts.",
    "label.collegeName": "College name",
    "label.curatorName": "Responsible curator",
    "label.curatorRole": "Role",
    "label.semester": "Period",
    "label.reportNote": "Report note",
    "button.saveProfile": "Save profile",
    "button.exportJson": "Export JSON",
    "button.exportCsv": "Export Journal CSV",
    "button.exportStudentsCsv": "Export Students CSV",
    "button.importJson": "Import JSON",
    "button.restoreDemo": "Restore Demo Data",
    "button.clearStorage": "Clear Browser Cache",
    "button.deleteProfile": "Delete profile",
    "modal.entry.new": "New record",
    "modal.entry.edit": "Edit record",
    "modal.student.new": "New personal file",
    "modal.student.edit": "Edit personal file",
    "modal.event.new": "New event",
    "modal.event.edit": "Edit event",
    "modal.ai.title": "AI student analysis",
    "modal.ai.loading": "AI is analyzing student data...",
    "modal.ai.placeholder": "Curator recommendations will appear here.",
    "label.entryStudent": "Student",
    "label.entryCategory": "Category",
    "label.entryDescription": "Description",
    "label.entryPoints": "Points",
    "label.entryDate": "Date",
    "label.entryEvent": "Event",
    "label.entryMeasure": "Action or comment",
    "placeholder.entryDescription": "Brief event description",
    "placeholder.entryMeasure": "For example: discussion, parent notification, curator follow-up",
    "label.studentName": "Full name",
    "label.studentGroup": "Group",
    "label.studentCurator": "Curator",
    "label.studentPhone": "Phone",
    "label.studentParent": "Parent contact",
    "label.studentEmail": "Email",
    "label.studentBirthDate": "Birth date",
    "label.studentFileNumber": "Personal file number",
    "label.studentFileStatus": "File status",
    "label.personalFile": "Personal file document",
    "label.studentStatus": "Support status",
    "label.studentRisk": "Automatic risk level",
    "hint.studentRiskAuto": "The level is calculated automatically from journal records, balance, contacts, and personal file status.",
    "label.studentAddress": "Address",
    "label.studentNote": "Comment",
    "label.eventTitle": "Event title",
    "label.eventGroup": "Group",
    "label.eventCategory": "Category",
    "label.eventDate": "Date",
    "label.eventStatus": "Status",
    "label.eventOwner": "Owner",
    "label.eventParticipants": "Participants",
    "label.eventDescription": "Description",
    "toast.savedEntry": "Record saved.",
    "toast.deletedEntry": "Record deleted.",
    "toast.savedStudent": "Personal file saved.",
    "toast.deletedStudent": "Student deleted.",
    "toast.savedEvent": "Event saved.",
    "toast.deletedEvent": "Event deleted.",
    "toast.aiReady": "AI analysis is ready.",
    "toast.aiGroupReady": "AI group report is ready.",
    "toast.savedProfile": "System profile saved.",
    "toast.deletedProfile": "Profile deleted.",
    "toast.deletedOwnProfile": "Profile deleted. You have been signed out.",
    "toast.imported": "JSON imported successfully.",
    "toast.restored": "Demo data restored.",
    "toast.cleared": "Local browser cache cleared.",
    "toast.required": "Please fill in all required fields.",
    "toast.linkedStudent": "You cannot delete a student linked to a login profile.",
    "toast.noStudents": "Add students to the current scope first.",
    "toast.noAccount": "Select a profile to sign in.",
    "confirm.deleteEntry": "Delete this record?",
    "confirm.deleteStudent": "Delete this personal file?",
    "confirm.deleteEvent": "Delete this event?",
    "confirm.deleteProfile": "Delete the profile {name}? Password sign-in for it will stop working.",
    "confirm.restoreDemo": "Restore demo data and replace current changes?",
    "confirm.clearStorage": "Clear the local browser cache and reload data from the server?",
    "page.info": "Showing {from}-{to} of {total}",
    "page.infoEmpty": "Showing 0-0 of 0",
    "report.scope": "Scope: {group}",
    "report.generated": "Generated on: {date}",
    "report.metrics": "Key metrics",
    "report.focus": "Students needing attention",
    "report.events": "Events",
    "report.noEvents": "No events in the current scope.",
    "report.noFocus": "No critical cases identified.",
    "report.aiPlaceholder": "Click “AI report” to generate an analytical summary for the current scope.",
    "report.aiStale": "The AI report was generated for another scope. Refresh it for the current group.",
    "report.aiMeta": "Scope: {group} · Model: {model} · Generated: {date}",
    "settings.account": "Active profile",
    "settings.language": "Language",
    "settings.theme": "Theme",
    "settings.students": "Students",
    "settings.entries": "Journal records",
    "settings.events": "Events",
    "settings.storage": "Storage",
    "settings.storageValue": "Node.js API, SQLite, and local cache",
    "settings.profileProtected": "Demo profile",
    "settings.profileRemovable": "Additional profile",
    "settings.profileCurrent": "Current sign-in",
    "settings.profileDeleteNote": "Deleting removes the sign-in profile from the site and SQLite.",
    "settings.profileProtectedNote": "This profile is part of the demo mode and cannot be deleted.",
    "misc.notLinked": "Not linked",
    "misc.noEvent": "No event",
    "misc.noDescription": "Description is missing",
    "misc.noMeasure": "Not specified",
    "misc.noContacts": "Contacts not filled",
    "misc.fileLabel": "Personal file",
    "misc.balanceLeader": "Best balance",
    "misc.studentsInScope": "Students in scope",
    "misc.recordsInScope": "Records in scope",
    "misc.events": "Events",
    "misc.completedEvents": "Completed events",
    "misc.highRisk": "High risk",
    "misc.participants": "Participants",
    "misc.personalFileCreated": "Personal file created. Contacts and individual support plan should be updated.",
    "misc.noRiskSignals": "No significant risk signals found.",
    "misc.riskScore": "Risk score",
    "risk.signal.high": "High risk students",
    "risk.signal.medium": "Medium risk students",
    "risk.signal.noContacts": "Missing contacts",
    "risk.signal.noPersonalFile": "No personal file attached",
    "risk.signal.negativeBalance": "Negative balance",
    "risk.reason.balanceHighNegative": "Strong negative balance in the journal",
    "risk.reason.balanceNegative": "Negative balance in the journal",
    "risk.reason.violationsMany": "Many violations in the journal",
    "risk.reason.violationsPresent": "There are disciplinary violations",
    "risk.reason.statusSupport": "Support status requires attention",
    "risk.reason.statusMonitoring": "Student remains under monitoring",
    "risk.reason.noContacts": "Contacts are not filled in",
    "risk.reason.partialContacts": "Not enough direct contacts",
    "risk.reason.noPersonalFile": "No personal file attached",
    "risk.reason.noPositiveDynamics": "No positive dynamics in the journal",
    "risk.reason.noRecords": "No records for dynamic assessment",
  },
};

Object.assign(ROLE_LABELS, {
  admin: { ru: "Администратор", kz: "Әкімші", en: "Administrator" },
  college_admin: {
    ru: "Заместитель директора по УВР",
    kz: "Оқу-тәрбие жұмысы жөніндегі директордың орынбасары",
    en: "Deputy Director for Academic and Educational Work",
  },
});

Object.assign(TEXT.ru, {
  "auth.note": "Доступны 5 демо-профилей: администратор, заместитель директора по учебно-воспитательной работе, куратор и два студента. Новые аккаунты создаёт администратор, публичная регистрация отключена.",
  "auth.sideLine1": "Администратор управляет доступами, ролями и системной сводкой колледжа.",
  "auth.sideLine2": "Куратор ведёт данные своей группы. Заместитель директора по учебно-воспитательной работе просматривает и выгружает сведения по всем группам без права изменения.",
  "auth.sideLine3": "Студенты входят по паролю и видят только свои данные и события своей группы.",
  "auth.scopeAdmin": "Системный контур",
  "auth.scopeCollegeAdmin": "Все учебные группы · только просмотр",
  "action.exportEventsCsv": "Мероприятия CSV",
  "misc.readOnly": "Только просмотр и выгрузка",
  "nav.adminSection": "Администрирование",
  "nav.adminItem": "Доступ и роли",
  "view.admin.title": "Администрирование доступа",
  "view.admin.subtitle": "Системная сводка, роли пользователей и управление аккаунтами.",
  "action.addAccount": "Создать аккаунт",
  "action.refreshAdmin": "Обновить доступы",
  "heading.adminSummary": "Системная сводка",
  "heading.adminSummaryText": "Ключевые показатели по студентам, аккаунтам и группам.",
  "heading.adminAccounts": "Управление аккаунтами",
  "heading.adminAccountsText": "Новые профили входа создаёт только администратор через кнопку «Создать аккаунт». Публичная регистрация отключена.",
  "heading.adminAccountsNote": "Карточки студентов и профили входа считаются отдельно. Добавление студента в список не создаёт ему логин автоматически.",
  "heading.adminAccountsHelper": "Для студента можно выбрать существующую карточку или просто указать группу вручную, если профиль ещё не привязан.",
  "heading.adminAccountsHelperEmpty": "Сейчас в списке только встроенные демо-профили. Чтобы зарегистрировать обычный аккаунт, нажмите «Создать аккаунт».",
  "filter.allRoles": "Все роли",
  "filter.allSources": "Все источники",
  "filter.allAccessStatuses": "Все статусы доступа",
  "search.accounts": "Поиск по имени или email",
  "table.accountName": "Имя",
  "table.accountEmail": "Email",
  "table.source": "Источник",
  "table.linkedStudent": "Связанный студент",
  "table.createdAt": "Создан",
  "button.createAccount": "Создать аккаунт",
  "button.updateAccount": "Сохранить аккаунт",
  "button.deleteAccount": "Удалить аккаунт",
  "modal.admin.new": "Новый аккаунт",
  "modal.admin.edit": "Редактировать аккаунт",
  "label.accountName": "ФИО пользователя",
  "label.accountEmail": "Email",
  "label.accountPassword": "Пароль",
  "label.accountRole": "Роль",
  "label.accountLinkedStudent": "Привязанный студент",
  "label.accountGroup": "Группа",
  "label.accountStatus": "Статус доступа",
  "placeholder.accountPasswordOptional": "Оставьте пустым, чтобы не менять пароль",
  "placeholder.accountPasswordRequired": "Не менее 8 символов, 1 заглавная буква и 1 специальный знак",
  "account.sourceDemo": "Демо",
  "account.sourceRegistered": "Регистрация",
  "account.statusActive": "Активен",
  "account.statusInactive": "Отключен",
  "toast.savedAccount": "Аккаунт сохранён.",
  "toast.deletedAccount": "Аккаунт удалён.",
  "toast.accountInactive": "Аккаунт отключен администратором.",
  "empty.accounts": "Аккаунты не найдены",
  "misc.loading": "Загрузка...",
  "misc.none": "Нет",
  "misc.studentCards": "Карточки студентов",
  "misc.loginProfiles": "Профили входа",
  "misc.registeredUsers": "Зарегистрировано",
  "misc.totalAccounts": "Всего аккаунтов",
  "misc.activeAccounts": "Активные аккаунты",
  "misc.inactiveAccounts": "Отключенные аккаунты",
  "misc.demoAccounts": "Демо-профили",
  "misc.groupsCount": "Учебные группы",
  "settings.accessManaged": "Доступы и роли",
  "settings.accessManagedText": "Управление пользователями перенесено в отдельный раздел администратора.",
  "confirm.deleteAccount": "Удалить аккаунт {name}? Парольный вход для него станет недоступен.",
  "heading.accessProfiles": "Доступы управляются администратором",
  "heading.accessProfilesText": "В этом разделе больше нет удаления профилей. Используйте вкладку администратора для работы с аккаунтами.",
});

Object.assign(TEXT.kz, {
  "auth.note": "5 демо-профиль қолжетімді: әкімші, оқу-тәрбие жұмысы жөніндегі директордың орынбасары, куратор және екі студент. Жаңа аккаунттарды әкімші жасайды, ашық тіркелу өшірілген.",
  "auth.sideLine1": "Әкімші қолжетімділікті, рөлдерді және жүйелік қорытындыны басқарады.",
  "auth.sideLine2": "Куратор өз тобының деректерін жүргізеді. Оқу-тәрбие жұмысы жөніндегі директордың орынбасары барлық топтардың мәліметтерін өзгеріс енгізбей қарайды және жүктейді.",
  "auth.sideLine3": "Студенттер құпиясөз арқылы кіріп, тек өз деректері мен тобының іс-шараларын көреді.",
  "auth.scopeAdmin": "Жүйелік контур",
  "auth.scopeCollegeAdmin": "Барлық оқу топтары · тек қарау",
  "action.exportEventsCsv": "Іс-шаралар CSV",
  "misc.readOnly": "Тек қарау және жүктеу",
  "nav.adminSection": "Әкімшілеу",
  "nav.adminItem": "Қолжетімділік пен рөлдер",
  "view.admin.title": "Қолжетімділікті әкімшілеу",
  "view.admin.subtitle": "Жүйелік көрсеткіштер, пайдаланушы рөлдері және аккаунттарды басқару.",
  "action.addAccount": "Аккаунт құру",
  "action.refreshAdmin": "Қолжетімділікті жаңарту",
  "heading.adminSummary": "Жүйелік қорытынды",
  "heading.adminSummaryText": "Студенттер, аккаунттар және топтар бойынша негізгі көрсеткіштер.",
  "heading.adminAccounts": "Аккаунттарды басқару",
  "heading.adminAccountsText": "Жаңа кіру профильдерін тек әкімші «Аккаунт құру» батырмасы арқылы жасайды. Ашық тіркелу өшірілген.",
  "heading.adminAccountsNote": "Студент карталары мен кіру аккаунттары бөлек есептеледі. Студентті тізімге қосу оған логинді автоматты түрде бермейді.",
  "heading.adminAccountsHelper": "Студент үшін бар картаны таңдауға немесе профиль әлі байланыспаса, топты қолмен көрсетуге болады.",
  "heading.adminAccountsHelperEmpty": "Қазір тізімде тек кірістірілген демо-профильдер бар. Кәдімгі аккаунт тіркеу үшін «Аккаунт құру» батырмасын басыңыз.",
  "filter.allRoles": "Барлық рөлдер",
  "filter.allSources": "Барлық көздер",
  "filter.allAccessStatuses": "Барлық мәртебелер",
  "search.accounts": "Аты немесе email бойынша іздеу",
  "table.accountName": "Аты",
  "table.accountEmail": "Email",
  "table.source": "Көзі",
  "table.linkedStudent": "Байланған студент",
  "table.createdAt": "Құрылған",
  "button.createAccount": "Аккаунт құру",
  "button.updateAccount": "Аккаунтты сақтау",
  "button.deleteAccount": "Аккаунтты жою",
  "modal.admin.new": "Жаңа аккаунт",
  "modal.admin.edit": "Аккаунтты өңдеу",
  "label.accountName": "Пайдаланушының аты-жөні",
  "label.accountEmail": "Email",
  "label.accountPassword": "Құпиясөз",
  "label.accountRole": "Рөл",
  "label.accountLinkedStudent": "Байланған студент",
  "label.accountGroup": "Топ",
  "label.accountStatus": "Қолжетімділік мәртебесі",
  "placeholder.accountPasswordOptional": "Құпиясөзді өзгертпесеңіз, бос қалдырыңыз",
  "placeholder.accountPasswordRequired": "Кемінде 8 таңба, 1 бас әріп және 1 арнайы белгі",
  "account.sourceDemo": "Демо",
  "account.sourceRegistered": "Тіркелген",
  "account.statusActive": "Белсенді",
  "account.statusInactive": "Өшірілген",
  "toast.savedAccount": "Аккаунт сақталды.",
  "toast.deletedAccount": "Аккаунт жойылды.",
  "toast.accountInactive": "Аккаунтты әкімші өшірген.",
  "empty.accounts": "Аккаунттар табылмады",
  "misc.loading": "Жүктелуде...",
  "misc.none": "Жоқ",
  "misc.studentCards": "Студент карталары",
  "misc.loginProfiles": "Кіру аккаунттары",
  "misc.registeredUsers": "Тіркелгендер",
  "misc.totalAccounts": "Барлық аккаунттар",
  "misc.activeAccounts": "Белсенді аккаунттар",
  "misc.inactiveAccounts": "Өшірілген аккаунттар",
  "misc.demoAccounts": "Демо-профильдер",
  "misc.groupsCount": "Оқу топтары",
  "settings.accessManaged": "Қолжетімділік пен рөлдер",
  "settings.accessManagedText": "Пайдаланушыларды басқару әкімшінің бөлек бөліміне ауыстырылды.",
  "confirm.deleteAccount": "{name} аккаунтын жою керек пе? Оған құпиясөзбен кіру тоқтатылады.",
  "heading.accessProfiles": "Қолжетімділікті әкімші басқарады",
  "heading.accessProfilesText": "Бұл бөлімде профильдерді жою жоқ. Аккаунттармен жұмыс істеу үшін әкімші бөліміне өтіңіз.",
});

Object.assign(TEXT.en, {
  "auth.note": "Five demo profiles are available: administrator, Deputy Director for Academic and Educational Work, curator, and two students. New accounts are created by the administrator; public registration is disabled.",
  "auth.sideLine1": "The administrator manages access, roles, and the college-wide system overview.",
  "auth.sideLine2": "The curator manages one group. The Deputy Director for Academic and Educational Work can review and export information for every group without editing rights.",
  "auth.sideLine3": "Students sign in with a password and only see their own data and group events.",
  "auth.scopeAdmin": "System scope",
  "auth.scopeCollegeAdmin": "All study groups · read-only",
  "action.exportEventsCsv": "Events CSV",
  "misc.readOnly": "View and export only",
  "nav.adminSection": "Administration",
  "nav.adminItem": "Access and Roles",
  "view.admin.title": "Access Administration",
  "view.admin.subtitle": "System overview, user roles, and account management.",
  "action.addAccount": "Create account",
  "action.refreshAdmin": "Refresh access",
  "heading.adminSummary": "System overview",
  "heading.adminSummaryText": "Key indicators for students, accounts, and groups.",
  "heading.adminAccounts": "Account management",
  "heading.adminAccountsText": "Only the administrator can create new sign-in profiles through the Create account button. Public registration is disabled.",
  "heading.adminAccountsNote": "Student cards and sign-in profiles are counted separately. Adding a student to the list does not create a login automatically.",
  "heading.adminAccountsHelper": "For a student profile, you can link an existing student card or enter the group manually if the profile is not linked yet.",
  "heading.adminAccountsHelperEmpty": "Only built-in demo profiles are listed right now. Click Create account to register a regular user.",
  "filter.allRoles": "All roles",
  "filter.allSources": "All sources",
  "filter.allAccessStatuses": "All access states",
  "search.accounts": "Search by name or email",
  "table.accountName": "Name",
  "table.accountEmail": "Email",
  "table.source": "Source",
  "table.linkedStudent": "Linked student",
  "table.createdAt": "Created",
  "button.createAccount": "Create account",
  "button.updateAccount": "Save account",
  "button.deleteAccount": "Delete account",
  "modal.admin.new": "New account",
  "modal.admin.edit": "Edit account",
  "label.accountName": "User full name",
  "label.accountEmail": "Email",
  "label.accountPassword": "Password",
  "label.accountRole": "Role",
  "label.accountLinkedStudent": "Linked student",
  "label.accountGroup": "Group",
  "label.accountStatus": "Access status",
  "placeholder.accountPasswordOptional": "Leave blank to keep the current password",
  "placeholder.accountPasswordRequired": "At least 8 characters, 1 uppercase letter, and 1 special character",
  "account.sourceDemo": "Demo",
  "account.sourceRegistered": "Registered",
  "account.statusActive": "Active",
  "account.statusInactive": "Disabled",
  "toast.savedAccount": "Account saved.",
  "toast.deletedAccount": "Account deleted.",
  "toast.accountInactive": "This account has been disabled by the administrator.",
  "empty.accounts": "No accounts found",
  "misc.loading": "Loading...",
  "misc.none": "None",
  "misc.studentCards": "Student cards",
  "misc.loginProfiles": "Sign-in profiles",
  "misc.registeredUsers": "Registered users",
  "misc.totalAccounts": "Total accounts",
  "misc.activeAccounts": "Active accounts",
  "misc.inactiveAccounts": "Disabled accounts",
  "misc.demoAccounts": "Demo profiles",
  "misc.groupsCount": "Study groups",
  "settings.accessManaged": "Access and roles",
  "settings.accessManagedText": "User management has been moved to the dedicated administrator section.",
  "confirm.deleteAccount": "Delete account {name}? Password sign-in will be disabled for it.",
  "heading.accessProfiles": "Access is managed by the administrator",
  "heading.accessProfilesText": "Profile deletion is no longer available here. Use the administrator tab to manage accounts.",
});

Object.assign(TEXT.ru, {
  "heading.riskOverview": "Автооценка риска",
  "heading.riskOverviewText": "Сигналы риска по текущей группе и причины для сопровождения.",
  "label.studentRisk": "Автоматический уровень риска",
  "hint.studentRiskAuto": "Уровень рассчитывается автоматически по журналу, балансу, контактам и данным личного дела.",
  "misc.noRiskSignals": "Существенных сигналов риска не обнаружено.",
  "misc.riskScore": "Балл риска",
  "risk.signal.high": "Высокий риск",
  "risk.signal.medium": "Средний риск",
  "risk.signal.noContacts": "Пустые контакты",
  "risk.signal.noPersonalFile": "Нет данных личного дела",
  "risk.signal.negativeBalance": "Отрицательный баланс",
  "risk.reason.balanceHighNegative": "Сильный отрицательный баланс в журнале",
  "risk.reason.balanceNegative": "Отрицательный баланс в журнале",
  "risk.reason.violationsMany": "Зафиксировано много нарушений",
  "risk.reason.violationsPresent": "Есть дисциплинарные нарушения",
  "risk.reason.statusSupport": "Статус сопровождения требует внимания",
  "risk.reason.statusMonitoring": "Студент находится на контроле",
  "risk.reason.noContacts": "Контакты не заполнены",
  "risk.reason.partialContacts": "Не хватает прямых контактов студента или родителя",
  "risk.reason.noPersonalFile": "Нет данных по личному делу",
  "risk.reason.noPositiveDynamics": "Нет положительной динамики по записям",
  "risk.reason.noRecords": "Недостаточно записей для оценки динамики",
});

Object.assign(TEXT.kz, {
  "heading.riskOverview": "Тәуекелді автобағалау",
  "heading.riskOverviewText": "Ағымдағы топ бойынша тәуекел сигналдары және сүйемелдеуге негіз болатын себептер.",
  "label.studentRisk": "Автоматты тәуекел деңгейі",
  "hint.studentRiskAuto": "Деңгей журнал, баланс, байланыс деректері және жеке іс мәліметтері бойынша автоматты есептеледі.",
  "misc.noRiskSignals": "Маңызды тәуекел белгілері анықталмады.",
  "misc.riskScore": "Тәуекел балы",
  "risk.signal.high": "Жоғары тәуекел",
  "risk.signal.medium": "Орташа тәуекел",
  "risk.signal.noContacts": "Байланыстар толтырылмаған",
  "risk.signal.noPersonalFile": "Жеке іс деректері жоқ",
  "risk.signal.negativeBalance": "Теріс баланс",
  "risk.reason.balanceHighNegative": "Журналда терең теріс баланс бар",
  "risk.reason.balanceNegative": "Журналда теріс баланс бар",
  "risk.reason.violationsMany": "Тәртіп бұзушылықтар көп тіркелген",
  "risk.reason.violationsPresent": "Тәртіп бұзушылықтар бар",
  "risk.reason.statusSupport": "Сүйемелдеу мәртебесі назарды қажет етеді",
  "risk.reason.statusMonitoring": "Студент бақылауда тұр",
  "risk.reason.noContacts": "Байланыс деректері толтырылмаған",
  "risk.reason.partialContacts": "Студент не ата-ана бойынша тікелей байланыс жеткіліксіз",
  "risk.reason.noPersonalFile": "Жеке іс бойынша деректер жоқ",
  "risk.reason.noPositiveDynamics": "Жазбаларда оң динамика жоқ",
  "risk.reason.noRecords": "Динамиканы бағалау үшін жазбалар жеткіліксіз",
});

Object.assign(TEXT.en, {
  "label.studentRisk": "Automatic risk level",
  "hint.studentRiskAuto": "The level is calculated automatically from journal records, balance, contacts, and personal file data.",
});

Object.assign(TEXT.ru, {
  "filter.allRisks": "Все категории внимания",
  "nav.curatorMaterials": "Кураторская деятельность",
  "view.curatorMaterials.title": "Кураторская деятельность",
  "view.curatorMaterials.subtitle": "Документы, планы, отчеты и фотоархив группы.",
  "materials.kicker": "ИС22-4Б · 2025-2026",
  "materials.heading": "Кураторская деятельность",
  "materials.text": "Все материалы группы собраны в тематические папки: отчеты, планы, протоколы и фотоархив.",
  "materials.sections": "разделов",
  "materials.files": "Файлы внутри папки",
  "materials.download": "Открыть файл",
  "materials.uploadKicker": "Новый раздел",
  "materials.uploadHeading": "Загрузить раздел",
  "materials.uploadText": "Создайте новый раздел кураторской деятельности и прикрепите к нему документы.",
  "materials.uploadTitle": "Название раздела",
  "materials.uploadSubtitle": "Краткое описание",
  "materials.uploadDescription": "Описание раздела",
  "materials.uploadFiles": "Файлы",
  "materials.uploadButton": "Загрузить раздел",
  "materials.uploading": "Загрузка...",
  "materials.uploadDone": "Раздел загружен.",
  "materials.uploadNeedFiles": "Выберите хотя бы один файл.",
  "materials.uploadDenied": "Загружать разделы может только куратор или администратор.",
  "materials.addFilesHeading": "Добавить файлы в эту папку",
  "materials.addFilesText": "Файлы сохранятся внутри выбранного раздела кураторской деятельности.",
  "materials.addFilesButton": "Добавить файлы",
  "materials.filesUploadDone": "Файлы добавлены в папку.",
  "materials.deleteSection": "Удалить раздел",
  "materials.deleteFile": "Удалить файл",
  "materials.deleteSectionConfirm": "Удалить этот раздел и все добавленные в него файлы?",
  "materials.deleteFileConfirm": "Удалить этот файл из папки?",
  "materials.sectionDeleted": "Раздел удалён.",
  "materials.fileDeleted": "Файл удалён.",
  "filter.allAccounting": "Все виды учета",
  "filter.allRemarks": "Все замечания",
  "filter.allFamilies": "Все семьи",
  "filter.allHealth": "Все по здоровью",
  "filter.allRegistration": "Вся прописка",
  "filter.allOrphans": "Все статусы опеки",
  "table.risk": "Категория внимания",
  "table.social": "Социальные сведения",
  "table.conclusion": "Итог",
  "heading.riskOverview": "Сводка сопровождения",
  "heading.riskOverviewText": "Сигналы внимания по текущей группе и причины для сопровождения.",
  "label.studentRisk": "Автоматическая категория внимания",
  "hint.studentRiskAuto": "Категория рассчитывается автоматически по журналу, балансу, контактам и данным личного дела.",
  "label.studentAccountingStatus": "Состоит ли на учете",
  "label.studentFamilyStatus": "Многодетная семья",
  "label.studentHealthStatus": "Состояние здоровья",
  "label.studentRegistrationType": "Прописка",
  "label.studentOrphanStatus": "Сиротство / опека",
  "label.studentRemarks2526": "Замечания за 2025-2026 учебный год",
  "label.studentCustomInfo": "Дополнительные пункты куратора",
  "misc.highRisk": "На особом контроле",
  "misc.riskScore": "Балл внимания",
  "misc.noRiskSignals": "Существенных сигналов внимания не обнаружено.",
  "misc.noSpecialMarks": "Без особых отметок",
  "misc.hasRemarks": "Есть замечания",
  "misc.noRemarks": "Замечаний нет",
  "misc.socialExport": "Социальный срез CSV",
  "balance.reward": "Рекомендовать к поощрению",
  "balance.positive": "Положительная динамика",
  "balance.stable": "Стабильно",
  "balance.talk": "Индивидуальная беседа",
  "balance.plan": "План сопровождения",
  "risk.signal.high": "Особый контроль",
  "risk.signal.medium": "Под наблюдением",
  "risk.reason.accounting": "Студент состоит на учете",
  "risk.reason.remarks": "Есть замечания за 2025-2026 учебный год",
  "risk.reason.health": "Есть особенности по здоровью",
  "risk.reason.orphan": "Нуждается в социальном сопровождении",
});

Object.assign(TEXT.kz, {
  "filter.allRisks": "Барлық назар санаттары",
  "nav.curatorMaterials": "Кураторлық қызмет",
  "view.curatorMaterials.title": "Кураторлық қызмет",
  "view.curatorMaterials.subtitle": "Топ құжаттары, жоспарлар, есептер және фотоархив.",
  "materials.kicker": "ИС22-4Б · 2025-2026",
  "materials.heading": "Кураторлық қызмет",
  "materials.text": "Топ материалдары тақырыптық папкаларға жинақталған: есептер, жоспарлар, хаттамалар және фотоархив.",
  "materials.sections": "бөлім",
  "materials.files": "Папка ішіндегі файлдар",
  "materials.download": "Файлды ашу",
  "materials.uploadKicker": "Жаңа бөлім",
  "materials.uploadHeading": "Бөлім жүктеу",
  "materials.uploadText": "Кураторлық қызметке жаңа бөлім жасап, құжаттарды тіркеңіз.",
  "materials.uploadTitle": "Бөлім атауы",
  "materials.uploadSubtitle": "Қысқаша сипаттама",
  "materials.uploadDescription": "Бөлім сипаттамасы",
  "materials.uploadFiles": "Файлдар",
  "materials.uploadButton": "Бөлімді жүктеу",
  "materials.uploading": "Жүктелуде...",
  "materials.uploadDone": "Бөлім жүктелді.",
  "materials.uploadNeedFiles": "Кемінде бір файл таңдаңыз.",
  "materials.uploadDenied": "Бөлімдерді тек куратор немесе әкімші жүктей алады.",
  "materials.addFilesHeading": "Осы папкаға файл қосу",
  "materials.addFilesText": "Файлдар кураторлық қызмет ішіндегі таңдалған бөлімге сақталады.",
  "materials.addFilesButton": "Файл қосу",
  "materials.filesUploadDone": "Файлдар папкаға қосылды.",
  "materials.deleteSection": "Бөлімді жою",
  "materials.deleteFile": "Файлды жою",
  "materials.deleteSectionConfirm": "Осы бөлімді және ішіндегі қосылған файлдарды жою керек пе?",
  "materials.deleteFileConfirm": "Осы файлды папкадан жою керек пе?",
  "materials.sectionDeleted": "Бөлім жойылды.",
  "materials.fileDeleted": "Файл жойылды.",
  "filter.allAccounting": "Барлық есеп түрлері",
  "filter.allRemarks": "Барлық ескертулер",
  "filter.allFamilies": "Барлық отбасы",
  "filter.allHealth": "Денсаулық бойынша бәрі",
  "filter.allRegistration": "Барлық тіркеу",
  "filter.allOrphans": "Қамқорлық мәртебелері",
  "table.risk": "Назар санаты",
  "table.social": "Әлеуметтік мәліметтер",
  "table.conclusion": "Қорытынды",
  "heading.riskOverview": "Сүйемелдеу қорытындысы",
  "heading.riskOverviewText": "Ағымдағы топ бойынша назар сигналдары және сүйемелдеу себептері.",
  "label.studentRisk": "Автоматты назар санаты",
  "hint.studentRiskAuto": "Санат журнал, баланс, байланыс деректері және жеке іс бойынша автоматты есептеледі.",
  "label.studentAccountingStatus": "Есепте тұруы",
  "label.studentFamilyStatus": "Көпбалалы отбасы",
  "label.studentHealthStatus": "Денсаулық жағдайы",
  "label.studentRegistrationType": "Тіркеу",
  "label.studentOrphanStatus": "Жетімдік / қамқорлық",
  "label.studentRemarks2526": "2025-2026 оқу жылындағы ескертулер",
  "label.studentCustomInfo": "Куратордың қосымша тармақтары",
  "misc.highRisk": "Ерекше бақылауда",
  "misc.riskScore": "Назар балы",
  "misc.noRiskSignals": "Маңызды назар белгілері анықталмады.",
  "misc.noSpecialMarks": "Ерекше белгі жоқ",
  "misc.hasRemarks": "Ескерту бар",
  "misc.noRemarks": "Ескерту жоқ",
  "misc.socialExport": "Әлеуметтік кесінді CSV",
  "balance.reward": "Марапаттауға ұсыну",
  "balance.positive": "Оң динамика",
  "balance.stable": "Тұрақты",
  "balance.talk": "Жеке әңгіме",
  "balance.plan": "Сүйемелдеу жоспары",
  "risk.signal.high": "Ерекше бақылау",
  "risk.signal.medium": "Бақылауда",
  "risk.reason.accounting": "Студент есепте тұр",
  "risk.reason.remarks": "2025-2026 оқу жылына ескертулер бар",
  "risk.reason.health": "Денсаулық бойынша ерекшелік бар",
  "risk.reason.orphan": "Әлеуметтік сүйемелдеуді қажет етеді",
});

Object.assign(TEXT.en, {
  "filter.allRisks": "All attention categories",
  "nav.curatorMaterials": "Curator Activities",
  "view.curatorMaterials.title": "Curator Activities",
  "view.curatorMaterials.subtitle": "Group documents, plans, reports, and photo archive.",
  "materials.kicker": "IS22-4B · 2025-2026",
  "materials.heading": "Curator Activities",
  "materials.text": "Group materials are organized into themed folders: reports, plans, protocols, and photo archive.",
  "materials.sections": "sections",
  "materials.files": "Files in this folder",
  "materials.download": "Open file",
  "materials.uploadKicker": "New section",
  "materials.uploadHeading": "Upload section",
  "materials.uploadText": "Create a new curator activity section and attach documents to it.",
  "materials.uploadTitle": "Section title",
  "materials.uploadSubtitle": "Short description",
  "materials.uploadDescription": "Section description",
  "materials.uploadFiles": "Files",
  "materials.uploadButton": "Upload section",
  "materials.uploading": "Uploading...",
  "materials.uploadDone": "Section uploaded.",
  "materials.uploadNeedFiles": "Choose at least one file.",
  "materials.uploadDenied": "Only the curator or administrator can upload sections.",
  "materials.addFilesHeading": "Add files to this folder",
  "materials.addFilesText": "Files will be saved inside the selected curator activity section.",
  "materials.addFilesButton": "Add files",
  "materials.filesUploadDone": "Files added to the folder.",
  "materials.deleteSection": "Delete section",
  "materials.deleteFile": "Delete file",
  "materials.deleteSectionConfirm": "Delete this section and all uploaded files inside it?",
  "materials.deleteFileConfirm": "Delete this file from the folder?",
  "materials.sectionDeleted": "Section deleted.",
  "materials.fileDeleted": "File deleted.",
  "filter.allAccounting": "All register statuses",
  "filter.allRemarks": "All remarks",
  "filter.allFamilies": "All families",
  "filter.allHealth": "All health statuses",
  "filter.allRegistration": "All registration types",
  "filter.allOrphans": "All care statuses",
  "table.risk": "Attention Category",
  "table.social": "Social Data",
  "table.conclusion": "Conclusion",
  "heading.riskOverview": "Support Summary",
  "heading.riskOverviewText": "Attention signals for the current group and support reasons.",
  "label.studentRisk": "Automatic attention category",
  "hint.studentRiskAuto": "The category is calculated automatically from journal records, balance, contacts, and personal file data.",
  "label.studentAccountingStatus": "Register status",
  "label.studentFamilyStatus": "Large family",
  "label.studentHealthStatus": "Health status",
  "label.studentRegistrationType": "Registration",
  "label.studentOrphanStatus": "Orphan / care status",
  "label.studentRemarks2526": "Remarks for 2025-2026 academic year",
  "label.studentCustomInfo": "Additional curator fields",
  "misc.highRisk": "Special Attention",
  "misc.riskScore": "Attention score",
  "misc.noRiskSignals": "No major attention signals found.",
  "misc.noSpecialMarks": "No special marks",
  "misc.hasRemarks": "Has remarks",
  "misc.noRemarks": "No remarks",
  "misc.socialExport": "Social filtered CSV",
  "balance.reward": "Recommend for reward",
  "balance.positive": "Positive dynamics",
  "balance.stable": "Stable",
  "balance.talk": "Individual discussion",
  "balance.plan": "Support plan",
  "risk.signal.high": "Special attention",
  "risk.signal.medium": "Under observation",
  "risk.reason.accounting": "Student is registered for support",
  "risk.reason.remarks": "Has remarks for the 2025-2026 academic year",
  "risk.reason.health": "Health-related support is required",
  "risk.reason.orphan": "Social support is required",
});

Object.assign(TEXT.ru, {
  "nav.chat": "Чат",
  "view.chat.title": "Чат",
  "view.chat.subtitle": "Переписка студента с куратором и администратором.",
  "heading.chatList": "Диалоги",
  "heading.chatListText": "Сообщения по сопровождению студентов.",
  "heading.chatEmpty": "Выберите диалог",
  "heading.chatEmptyText": "Сообщения появятся после выбора контакта.",
  "chat.curator": "Куратор",
  "chat.admin": "Администратор",
  "chat.withCurator": "Связаться с куратором",
  "chat.withAdmin": "Связаться с администратором",
  "chat.noMessages": "Сообщений пока нет.",
  "chat.placeholder": "Написать сообщение",
  "chat.send": "Отправить",
  "chat.call": "Позвонить",
  "chat.unread": "Новые",
  "toast.emptyMessage": "Введите текст сообщения.",
  "toast.messageSent": "Сообщение отправлено.",
});

Object.assign(TEXT.kz, {
  "nav.chat": "Чат",
  "view.chat.title": "Чат",
  "view.chat.subtitle": "Студенттің куратормен және әкімшімен хат алмасуы.",
  "heading.chatList": "Диалогтар",
  "heading.chatListText": "Студенттерді сүйемелдеу бойынша хабарламалар.",
  "heading.chatEmpty": "Диалогты таңдаңыз",
  "heading.chatEmptyText": "Контакт таңдалғаннан кейін хабарламалар көрсетіледі.",
  "chat.curator": "Куратор",
  "chat.admin": "Әкімші",
  "chat.withCurator": "Куратормен байланысу",
  "chat.withAdmin": "Әкімшімен байланысу",
  "chat.noMessages": "Әзірге хабарламалар жоқ.",
  "chat.placeholder": "Хабарлама жазу",
  "chat.send": "Жіберу",
  "chat.call": "Қоңырау шалу",
  "chat.unread": "Жаңа",
  "toast.emptyMessage": "Хабарлама мәтінін енгізіңіз.",
  "toast.messageSent": "Хабарлама жіберілді.",
});

Object.assign(TEXT.en, {
  "nav.chat": "Chat",
  "view.chat.title": "Chat",
  "view.chat.subtitle": "Student messages with the curator and administrator.",
  "heading.chatList": "Conversations",
  "heading.chatListText": "Support messages by student.",
  "heading.chatEmpty": "Select a conversation",
  "heading.chatEmptyText": "Messages appear after a contact is selected.",
  "chat.curator": "Curator",
  "chat.admin": "Administrator",
  "chat.withCurator": "Contact curator",
  "chat.withAdmin": "Contact administrator",
  "chat.noMessages": "No messages yet.",
  "chat.placeholder": "Write a message",
  "chat.send": "Send",
  "chat.call": "Call",
  "chat.unread": "New",
  "toast.emptyMessage": "Enter a message.",
  "toast.messageSent": "Message sent.",
});

Object.assign(TEXT.ru, {
  "chat.clear": "Очистить чат",
  "chat.attach": "Файл",
  "chat.students": "Студенты",
  "chat.withStudent": "Чат со студентом",
  "chat.fileTooLarge": "Файл слишком большой. Максимум 2 МБ.",
  "chat.mediaAttached": "Файл прикреплен: {name}",
  "confirm.clearChat": "Очистить этот диалог у всех участников?",
  "toast.chatCleared": "Диалог очищен.",
});

Object.assign(TEXT.kz, {
  "chat.clear": "Чатты тазарту",
  "chat.attach": "Файл",
  "chat.students": "Студенттер",
  "chat.withStudent": "Студентпен чат",
  "chat.fileTooLarge": "Файл тым үлкен. Ең көбі 2 МБ.",
  "chat.mediaAttached": "Файл тіркелді: {name}",
  "confirm.clearChat": "Бұл диалогты барлық қатысушыдан тазарту керек пе?",
  "toast.chatCleared": "Диалог тазартылды.",
});

Object.assign(TEXT.en, {
  "chat.clear": "Clear chat",
  "chat.attach": "File",
  "chat.students": "Students",
  "chat.withStudent": "Student chat",
  "chat.fileTooLarge": "The file is too large. Maximum size is 2 MB.",
  "chat.mediaAttached": "File attached: {name}",
  "confirm.clearChat": "Clear this conversation for everyone?",
  "toast.chatCleared": "Conversation cleared.",
});

const CHAT_CONTACTS = {
  curator: {
    role: "curator",
    phone: "87004040022",
    labelKey: "chat.curator",
    studentLabelKey: "chat.withCurator",
  },
  admin: {
    role: "admin",
    phone: "87088336121",
    labelKey: "chat.admin",
    studentLabelKey: "chat.withAdmin",
  },
};
const CHAT_MEDIA_MAX_BYTES = 2 * 1024 * 1024;

const DEFAULT_ACCOUNTS = [
  {
    id: "acc-admin",
    role: "admin",
    name: "Администратор",
    email: "admin@scm.local",
    password: "",
    linkedStudentId: "",
  },
  {
    id: "acc-college-admin",
    role: "college_admin",
    name: "Абдраимова Асыл Адильмуратовна",
    email: "abdraiymova.asyl@scm.local",
    password: "",
    linkedStudentId: "",
  },
  {
    id: "acc-curator",
    role: "curator",
    name: "Сауле Бактыбаевна",
    email: "saule.baktybaevna@scm.local",
    password: "",
    group: DEFAULT_GROUP,
    linkedStudentId: "",
  },
  {
    id: "acc-student-kenesarin",
    role: "student",
    name: "Кенесарин Рамазан Айтжанұлы",
    email: "ramazan.ken@scm.local",
    password: "",
    linkedStudentId: "is22b-15",
  },
  {
    id: "acc-student-zmagambetov",
    role: "student",
    name: "Змагамбетов Алан Серикович",
    email: "alan.zma@scm.local",
    password: "",
    linkedStudentId: "is22b-13",
  },
];

DEFAULT_ACCOUNTS.forEach((account) => {
  account.userId = "";
  account.group = account.group || (["curator", "student"].includes(account.role) ? DEFAULT_GROUP : "");
  account.isActive = true;
  account.source = "demo";
  account.isDemo = true;
  account.createdAt = "";
});

const ui = {
  activeView: "journal",
  activeGroup: DEFAULT_GROUP,
  pages: {
    journal: 1,
    students: 1,
    events: 1,
    admin: 1,
  },
  filters: {
    journalType: "all",
    journalCategory: "all",
    journalSearch: "",
    studentStatus: "all",
    studentRisk: "all",
    studentAccounting: "all",
    studentRemark: "all",
    studentFamily: "all",
    studentHealth: "all",
    studentRegistration: "all",
    studentOrphan: "all",
    studentSearch: "",
    eventStatus: "all",
    eventCategory: "all",
    eventSearch: "",
    adminRole: "all",
    adminSource: "all",
    adminActive: "all",
    adminSearch: "",
  },
  chat: {
    channel: "curator",
    studentId: "",
  },
  editing: {
    entryId: null,
    studentId: null,
    eventId: null,
    accountId: null,
  },
  selectedEntryType: "achievement",
  activeMaterialId: "group-report",
  authSelectedAccountId: null,
};

let state = {
  preferences: { language: "ru", theme: "light" },
  session: { accountId: "" },
  profile: {},
  accounts: [],
  students: [],
  events: [],
  entries: [],
  messages: [],
  materials: [],
  groupWorkspaces: {},
  deletedMaterialIds: [],
  deletedMaterialFileHrefs: [],
};

state = buildDemoState();
window.__scmAppReady = false;
let elements = {};
let toastTimer = null;
let studentSyncTimer = null;
let stateSyncInFlight = false;
const customSelectInstances = new Set();
let activeCustomSelect = null;
let customSelectEventsBound = false;
let adminPanelState = {
  loaded: false,
  loading: false,
  stats: null,
  accounts: [],
};
let aiGroupReportState = createAiGroupReportState();

function createAiGroupReportState() {
  return {
    loading: false,
    scopeKey: "",
    scopeLabel: "",
    analysis: "",
    model: "",
    generatedAt: "",
    error: "",
  };
}

function resetAiGroupReportState() {
  aiGroupReportState = createAiGroupReportState();
}

document.addEventListener("DOMContentLoaded", init);

async function init() {
  cacheElements();
  bindEvents();
  applySidebarLayout();
  state = await loadState();
  applySessionScope();
  applyPreferences();
  renderAll();
  window.__scmAppReady = true;
  if (!state.session.accountId) {
    ui.authSelectedAccountId = state.accounts[0]?.id || null;
  }
}

function initCustomSelects(root = document) {
  root.querySelectorAll("select:not([multiple]):not([data-native-select])").forEach((select) => {
    if (!select.dataset.scmSelectEnhanced) {
      enhanceCustomSelect(select);
    }
  });

  refreshCustomSelects();
  if (customSelectEventsBound) {
    return;
  }

  customSelectEventsBound = true;
  document.addEventListener("pointerdown", (event) => {
    if (!activeCustomSelect) {
      return;
    }
    if (
      activeCustomSelect.wrapper.contains(event.target) ||
      activeCustomSelect.menu.contains(event.target)
    ) {
      return;
    }
    closeCustomSelectMenu();
  });
  window.addEventListener("resize", closeCustomSelectMenu);
  document.addEventListener("scroll", (event) => {
    if (activeCustomSelect && (event.target === activeCustomSelect.menu || activeCustomSelect.menu.contains(event.target))) {
      return;
    }
    closeCustomSelectMenu();
  }, true);
}

function enhanceCustomSelect(select) {
  const wrapper = document.createElement("div");
  const variant = select.classList.contains("control-select")
    ? "control"
    : select.classList.contains("filter-select")
      ? "filter"
      : "form";
  wrapper.className = `scm-select scm-select-${variant}`;
  select.parentNode.insertBefore(wrapper, select);
  wrapper.appendChild(select);
  select.dataset.scmSelectEnhanced = "true";
  select.classList.add("scm-select-native");
  select.tabIndex = -1;
  select.setAttribute("aria-hidden", "true");

  const trigger = document.createElement("button");
  trigger.className = "scm-select-trigger";
  trigger.type = "button";
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");
  wrapper.appendChild(trigger);

  const menu = document.createElement("div");
  menu.className = "scm-select-menu hidden";
  menu.id = `scm-select-menu-${select.id || customSelectInstances.size + 1}`;
  menu.setAttribute("role", "listbox");
  document.body.appendChild(menu);
  trigger.setAttribute("aria-controls", menu.id);

  const instance = {
    select,
    wrapper,
    trigger,
    menu,
    highlightedIndex: -1,
    observer: null,
  };

  trigger.addEventListener("click", () => {
    if (select.disabled) {
      return;
    }
    if (activeCustomSelect === instance) {
      closeCustomSelectMenu();
    } else {
      openCustomSelectMenu(instance);
    }
  });
  trigger.addEventListener("keydown", (event) => handleCustomSelectKeydown(event, instance));
  select.addEventListener("change", () => syncCustomSelect(instance));
  select.addEventListener("focus", () => trigger.focus());
  menu.addEventListener("click", (event) => {
    const optionButton = event.target.closest("[data-select-option-index]");
    if (!optionButton || optionButton.disabled) {
      return;
    }
    chooseCustomSelectOption(instance, Number(optionButton.dataset.selectOptionIndex));
  });

  instance.observer = new MutationObserver(() => syncCustomSelect(instance));
  instance.observer.observe(select, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["disabled", "label", "selected", "hidden"],
  });
  customSelectInstances.add(instance);
  syncCustomSelect(instance);
}

function refreshCustomSelects() {
  customSelectInstances.forEach((instance) => {
    if (!instance.select.isConnected) {
      instance.observer?.disconnect();
      instance.menu.remove();
      customSelectInstances.delete(instance);
      if (activeCustomSelect === instance) {
        activeCustomSelect = null;
      }
      return;
    }
    syncCustomSelect(instance);
  });
}

function syncCustomSelect(instance) {
  const { select, trigger, wrapper } = instance;
  const selectedOption = select.options[select.selectedIndex] || select.options[0];
  const label = selectedOption?.textContent?.trim() || "—";
  trigger.innerHTML = `
    <span class="scm-select-value">${escapeHtml(label)}</span>
    <span class="scm-select-chevron" aria-hidden="true"></span>
  `;
  trigger.disabled = select.disabled;
  trigger.setAttribute("aria-label", select.getAttribute("aria-label") || label);
  wrapper.classList.toggle("is-disabled", select.disabled);
  if (activeCustomSelect === instance) {
    renderCustomSelectOptions(instance);
    positionCustomSelectMenu(instance);
  }
}

function renderCustomSelectOptions(instance) {
  const { select, menu } = instance;
  menu.innerHTML = [...select.options].map((option, index) => `
    <button
      class="scm-select-option ${index === select.selectedIndex ? "is-selected" : ""} ${index === instance.highlightedIndex ? "is-highlighted" : ""}"
      type="button"
      role="option"
      aria-selected="${index === select.selectedIndex}"
      data-select-option-index="${index}"
      ${option.disabled || option.hidden ? "disabled" : ""}
    >
      <span>${escapeHtml(option.textContent.trim())}</span>
      <span class="scm-select-check" aria-hidden="true">✓</span>
    </button>
  `).join("");
}

function openCustomSelectMenu(instance) {
  closeCustomSelectMenu();
  activeCustomSelect = instance;
  instance.highlightedIndex = instance.select.selectedIndex;
  instance.wrapper.classList.add("is-open");
  instance.trigger.setAttribute("aria-expanded", "true");
  instance.menu.classList.remove("hidden");
  renderCustomSelectOptions(instance);
  positionCustomSelectMenu(instance);
  requestAnimationFrame(() => {
    instance.menu.classList.add("is-visible");
    instance.menu.querySelector(".is-selected")?.scrollIntoView({ block: "nearest" });
  });
}

function closeCustomSelectMenu() {
  if (!activeCustomSelect) {
    return;
  }
  const instance = activeCustomSelect;
  activeCustomSelect = null;
  instance.wrapper.classList.remove("is-open");
  instance.trigger.setAttribute("aria-expanded", "false");
  instance.menu.classList.remove("is-visible");
  instance.menu.classList.add("hidden");
}

function positionCustomSelectMenu(instance) {
  if (activeCustomSelect !== instance || instance.menu.classList.contains("hidden")) {
    return;
  }
  const rect = instance.trigger.getBoundingClientRect();
  const menu = instance.menu;
  const margin = 10;
  const width = Math.max(rect.width, 190);
  const menuWidth = Math.min(width, window.innerWidth - margin * 2);
  menu.style.width = `${menuWidth}px`;
  menu.style.maxHeight = `${Math.min(300, window.innerHeight - margin * 2)}px`;
  const measuredHeight = Math.min(menu.scrollHeight, 300);
  const roomBelow = window.innerHeight - rect.bottom - margin;
  const openAbove = roomBelow < Math.min(measuredHeight, 190) && rect.top > roomBelow;
  const top = openAbove
    ? Math.max(margin, rect.top - measuredHeight - 8)
    : Math.min(window.innerHeight - measuredHeight - margin, rect.bottom + 8);
  const left = Math.min(Math.max(margin, rect.left), window.innerWidth - menuWidth - margin);
  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
  menu.classList.toggle("opens-up", openAbove);
}

function handleCustomSelectKeydown(event, instance) {
  if (["ArrowDown", "ArrowUp"].includes(event.key)) {
    event.preventDefault();
    if (activeCustomSelect !== instance) {
      openCustomSelectMenu(instance);
    }
    moveCustomSelectHighlight(instance, event.key === "ArrowDown" ? 1 : -1);
    return;
  }
  if (event.key === "Escape") {
    event.preventDefault();
    closeCustomSelectMenu();
    return;
  }
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    if (activeCustomSelect !== instance) {
      openCustomSelectMenu(instance);
      return;
    }
    chooseCustomSelectOption(instance, instance.highlightedIndex);
  }
}

function moveCustomSelectHighlight(instance, direction) {
  const options = [...instance.select.options];
  if (!options.length) {
    return;
  }
  let nextIndex = instance.highlightedIndex;
  for (let attempt = 0; attempt < options.length; attempt += 1) {
    nextIndex = (nextIndex + direction + options.length) % options.length;
    if (!options[nextIndex].disabled && !options[nextIndex].hidden) {
      instance.highlightedIndex = nextIndex;
      renderCustomSelectOptions(instance);
      instance.menu.querySelector(".is-highlighted")?.scrollIntoView({ block: "nearest" });
      break;
    }
  }
}

function chooseCustomSelectOption(instance, optionIndex) {
  const option = instance.select.options[optionIndex];
  if (!option || option.disabled || option.hidden) {
    return;
  }
  instance.select.selectedIndex = optionIndex;
  instance.select.dispatchEvent(new Event("change", { bubbles: true }));
  syncCustomSelect(instance);
  closeCustomSelectMenu();
  instance.trigger.focus();
}

function cacheElements() {
  elements = {
    authScreen: document.getElementById("authScreen"),
    authBrandSub: document.getElementById("authBrandSub"),
    authLoginTitle: document.getElementById("authLoginTitle"),
    authLoginNote: document.getElementById("authLoginNote"),
    authLoginHint: document.getElementById("authLoginHint"),
    authAccountList: document.getElementById("authAccountList"),
    authSideHeading: document.getElementById("authSideHeading"),
    authSideList: document.getElementById("authSideList"),
    sidebarBackdrop: document.getElementById("sidebarBackdrop"),
    sidebar: document.getElementById("sidebar"),
    sidebarClose: document.getElementById("sidebarClose"),
    sidebarToggle: document.getElementById("sidebarToggle"),
    menuButton: document.getElementById("menuButton"),
    sidebarCollegeName: document.getElementById("sidebarCollegeName"),
    sidebarSubtitle: document.getElementById("sidebarSubtitle"),
    navMainLabel: document.getElementById("navMainLabel"),
    navJournalLabel: document.getElementById("navJournalLabel"),
    navStudentsLabel: document.getElementById("navStudentsLabel"),
    navEventsLabel: document.getElementById("navEventsLabel"),
    navChatLabel: document.getElementById("navChatLabel"),
    chatNavItem: document.getElementById("chatNavItem"),
    chatUnreadBadge: document.getElementById("chatUnreadBadge"),
    navAnalyticsLabel: document.getElementById("navAnalyticsLabel"),
    navStatsLabel: document.getElementById("navStatsLabel"),
    navReportsLabel: document.getElementById("navReportsLabel"),
    navMaterialsLabel: document.getElementById("navMaterialsLabel"),
    materialsNavItem: document.getElementById("materialsNavItem"),
    navAdminLabel: document.getElementById("navAdminLabel"),
    navAdminItemLabel: document.getElementById("navAdminItemLabel"),
    adminNavItem: document.getElementById("adminNavItem"),
    navSettingsLabel: document.getElementById("navSettingsLabel"),
    navSettingsItemLabel: document.getElementById("navSettingsItemLabel"),
    settingsNavItem: document.getElementById("settingsNavItem"),
    navItems: [...document.querySelectorAll(".nav-item[data-view]")],
    profileAvatar: document.getElementById("profileAvatar"),
    profileName: document.getElementById("profileName"),
    profileRole: document.getElementById("profileRole"),
    logoutButton: document.getElementById("logoutButton"),
    topbarTitle: document.getElementById("topbarTitle"),
    topbarSubtitle: document.getElementById("topbarSubtitle"),
    groupBadges: document.getElementById("groupBadges"),
    languageSelect: document.getElementById("languageSelect"),
    themeToggle: document.getElementById("themeToggle"),
    secondaryAction: document.getElementById("secondaryAction"),
    primaryAction: document.getElementById("primaryAction"),
    journalStats: document.getElementById("journalStats"),
    journalFilterLabel: document.getElementById("journalFilterLabel"),
    journalFilterAll: document.getElementById("journalFilterAll"),
    journalFilterAchievements: document.getElementById("journalFilterAchievements"),
    journalFilterViolations: document.getElementById("journalFilterViolations"),
    journalCategoryFilter: document.getElementById("journalCategoryFilter"),
    journalSearch: document.getElementById("journalSearch"),
    journalTableBody: document.getElementById("journalTableBody"),
    journalEmptyState: document.getElementById("journalEmptyState"),
    journalEmptyText: document.getElementById("journalEmptyText"),
    journalPageInfo: document.getElementById("journalPageInfo"),
    journalPageBtns: document.getElementById("journalPageBtns"),
    studentStats: document.getElementById("studentStats"),
    studentsHeading: document.getElementById("studentsHeading"),
    studentsHeadingText: document.getElementById("studentsHeadingText"),
    studentSearch: document.getElementById("studentSearch"),
    studentStatusFilter: document.getElementById("studentStatusFilter"),
    studentRiskFilter: document.getElementById("studentRiskFilter"),
    studentAccountingFilter: document.getElementById("studentAccountingFilter"),
    studentRemarkFilter: document.getElementById("studentRemarkFilter"),
    studentFamilyFilter: document.getElementById("studentFamilyFilter"),
    studentHealthFilter: document.getElementById("studentHealthFilter"),
    studentRegistrationFilter: document.getElementById("studentRegistrationFilter"),
    studentOrphanFilter: document.getElementById("studentOrphanFilter"),
    studentTableBody: document.getElementById("studentTableBody"),
    studentEmptyState: document.getElementById("studentEmptyState"),
    studentEmptyText: document.getElementById("studentEmptyText"),
    studentPageInfo: document.getElementById("studentPageInfo"),
    studentPageBtns: document.getElementById("studentPageBtns"),
    eventStats: document.getElementById("eventStats"),
    eventsHeading: document.getElementById("eventsHeading"),
    eventsHeadingText: document.getElementById("eventsHeadingText"),
    eventSearch: document.getElementById("eventSearch"),
    eventStatusFilter: document.getElementById("eventStatusFilter"),
    eventCategoryFilter: document.getElementById("eventCategoryFilter"),
    eventGrid: document.getElementById("eventGrid"),
    eventEmptyState: document.getElementById("eventEmptyState"),
    eventEmptyText: document.getElementById("eventEmptyText"),
    eventPageInfo: document.getElementById("eventPageInfo"),
    eventPageBtns: document.getElementById("eventPageBtns"),
    analyticsStats: document.getElementById("analyticsStats"),
    groupBalanceHeading: document.getElementById("groupBalanceHeading"),
    groupBalanceText: document.getElementById("groupBalanceText"),
    groupChart: document.getElementById("groupChart"),
    categoriesHeading: document.getElementById("categoriesHeading"),
    categoriesText: document.getElementById("categoriesText"),
    categoryChart: document.getElementById("categoryChart"),
    curatorsHeading: document.getElementById("curatorsHeading"),
    curatorsText: document.getElementById("curatorsText"),
    curatorChart: document.getElementById("curatorChart"),
    monthsHeading: document.getElementById("monthsHeading"),
    monthsText: document.getElementById("monthsText"),
    monthChart: document.getElementById("monthChart"),
    topStudentsHeading: document.getElementById("topStudentsHeading"),
    topStudentsText: document.getElementById("topStudentsText"),
    topStudentsList: document.getElementById("topStudentsList"),
    riskOverviewHeading: document.getElementById("riskOverviewHeading"),
    riskOverviewText: document.getElementById("riskOverviewText"),
    riskOverviewList: document.getElementById("riskOverviewList"),
    attentionHeading: document.getElementById("attentionHeading"),
    attentionText: document.getElementById("attentionText"),
    attentionStudentsList: document.getElementById("attentionStudentsList"),
    reportHeading: document.getElementById("reportHeading"),
    reportGeneratedAt: document.getElementById("reportGeneratedAt"),
    generateAiReportInline: document.getElementById("generateAiReportInline"),
    printReportInline: document.getElementById("printReportInline"),
    downloadReportInline: document.getElementById("downloadReportInline"),
    reportMetrics: document.getElementById("reportMetrics"),
    reportHighlightsHeading: document.getElementById("reportHighlightsHeading"),
    reportHighlights: document.getElementById("reportHighlights"),
    reportFocusHeading: document.getElementById("reportFocusHeading"),
    reportFocusList: document.getElementById("reportFocusList"),
    reportEventsHeading: document.getElementById("reportEventsHeading"),
    reportEventList: document.getElementById("reportEventList"),
    reportTextHeading: document.getElementById("reportTextHeading"),
    reportTextPreview: document.getElementById("reportTextPreview"),
    reportAiHeading: document.getElementById("reportAiHeading"),
    reportAiMeta: document.getElementById("reportAiMeta"),
    reportAiBody: document.getElementById("reportAiBody"),
    materialsKicker: document.getElementById("materialsKicker"),
    materialsHeading: document.getElementById("materialsHeading"),
    materialsText: document.getElementById("materialsText"),
    materialsCount: document.getElementById("materialsCount"),
    materialsCountLabel: document.getElementById("materialsCountLabel"),
    materialsGrid: document.getElementById("materialsGrid"),
    materialsDetail: document.getElementById("materialsDetail"),
    materialsUploadForm: document.getElementById("materialsUploadForm"),
    materialsUploadKicker: document.getElementById("materialsUploadKicker"),
    materialsUploadHeading: document.getElementById("materialsUploadHeading"),
    materialsUploadText: document.getElementById("materialsUploadText"),
    materialsUploadTitleLabel: document.getElementById("materialsUploadTitleLabel"),
    materialsUploadTitle: document.getElementById("materialsUploadTitle"),
    materialsUploadSubtitleLabel: document.getElementById("materialsUploadSubtitleLabel"),
    materialsUploadSubtitle: document.getElementById("materialsUploadSubtitle"),
    materialsUploadDescriptionLabel: document.getElementById("materialsUploadDescriptionLabel"),
    materialsUploadDescription: document.getElementById("materialsUploadDescription"),
    materialsUploadFilesLabel: document.getElementById("materialsUploadFilesLabel"),
    materialsUploadFiles: document.getElementById("materialsUploadFiles"),
    materialsUploadButton: document.getElementById("materialsUploadButton"),
    materialsUploadStatus: document.getElementById("materialsUploadStatus"),
    chatListHeading: document.getElementById("chatListHeading"),
    chatListText: document.getElementById("chatListText"),
    chatThreadList: document.getElementById("chatThreadList"),
    chatThreadTitle: document.getElementById("chatThreadTitle"),
    chatThreadSubtitle: document.getElementById("chatThreadSubtitle"),
    chatCallButton: document.getElementById("chatCallButton"),
    chatClearButton: document.getElementById("chatClearButton"),
    chatMessages: document.getElementById("chatMessages"),
    chatForm: document.getElementById("chatForm"),
    chatInput: document.getElementById("chatInput"),
    chatMediaInput: document.getElementById("chatMediaInput"),
    chatFilePreview: document.getElementById("chatFilePreview"),
    chatSendButton: document.getElementById("chatSendButton"),
    adminStats: document.getElementById("adminStats"),
    adminSummaryHeading: document.getElementById("adminSummaryHeading"),
    adminSummaryText: document.getElementById("adminSummaryText"),
    adminSystemSummary: document.getElementById("adminSystemSummary"),
    adminAccountsHeading: document.getElementById("adminAccountsHeading"),
    adminAccountsText: document.getElementById("adminAccountsText"),
    adminAccountsNote: document.getElementById("adminAccountsNote"),
    adminAccountsHelper: document.getElementById("adminAccountsHelper"),
    adminRoleFilter: document.getElementById("adminRoleFilter"),
    adminSourceFilter: document.getElementById("adminSourceFilter"),
    adminActiveFilter: document.getElementById("adminActiveFilter"),
    adminSearch: document.getElementById("adminSearch"),
    adminAccountTableBody: document.getElementById("adminAccountTableBody"),
    adminAccountEmptyState: document.getElementById("adminAccountEmptyState"),
    adminAccountEmptyText: document.getElementById("adminAccountEmptyText"),
    profileHeading: document.getElementById("profileHeading"),
    profileHeadingText: document.getElementById("profileHeadingText"),
    profileForm: document.getElementById("profileForm"),
    storageHeading: document.getElementById("storageHeading"),
    storageHeadingText: document.getElementById("storageHeadingText"),
    exportJsonButton: document.getElementById("exportJsonButton"),
    exportCsvButton: document.getElementById("exportCsvButton"),
    exportStudentsCsvButton: document.getElementById("exportStudentsCsvButton"),
    importJsonButton: document.getElementById("importJsonButton"),
    restoreDemoButton: document.getElementById("restoreDemoButton"),
    clearStorageButton: document.getElementById("clearStorageButton"),
    settingsSummary: document.getElementById("settingsSummary"),
    accessProfilesHeading: document.getElementById("accessProfilesHeading"),
    accessProfilesText: document.getElementById("accessProfilesText"),
    settingsAccountList: document.getElementById("settingsAccountList"),
    collegeNameLabel: document.getElementById("collegeNameLabel"),
    curatorNameLabel: document.getElementById("curatorNameLabel"),
    curatorRoleLabel: document.getElementById("curatorRoleLabel"),
    semesterLabel: document.getElementById("semesterLabel"),
    reportNoteLabel: document.getElementById("reportNoteLabel"),
    saveProfileButton: document.getElementById("saveProfileButton"),
    entryModalOverlay: document.getElementById("entryModalOverlay"),
    entryModalTitle: document.getElementById("entryModalTitle"),
    entryForm: document.getElementById("entryForm"),
    entryTypeAchievement: document.getElementById("entryTypeAchievement"),
    entryTypeViolation: document.getElementById("entryTypeViolation"),
    entryStudent: document.getElementById("entryStudent"),
    entryCategory: document.getElementById("entryCategory"),
    entryDescription: document.getElementById("entryDescription"),
    entryPoints: document.getElementById("entryPoints"),
    entryDate: document.getElementById("entryDate"),
    entryEvent: document.getElementById("entryEvent"),
    entryMeasure: document.getElementById("entryMeasure"),
    entryStudentLabel: document.getElementById("entryStudentLabel"),
    entryCategoryLabel: document.getElementById("entryCategoryLabel"),
    entryDescriptionLabel: document.getElementById("entryDescriptionLabel"),
    entryPointsLabel: document.getElementById("entryPointsLabel"),
    entryDateLabel: document.getElementById("entryDateLabel"),
    entryEventLabel: document.getElementById("entryEventLabel"),
    entryMeasureLabel: document.getElementById("entryMeasureLabel"),
    entryCancelButton: document.getElementById("entryCancelButton"),
    entrySaveButton: document.getElementById("entrySaveButton"),
    studentModalOverlay: document.getElementById("studentModalOverlay"),
    studentModalTitle: document.getElementById("studentModalTitle"),
    studentForm: document.getElementById("studentForm"),
    studentName: document.getElementById("studentName"),
    studentGroup: document.getElementById("studentGroup"),
    studentCurator: document.getElementById("studentCurator"),
    studentPhone: document.getElementById("studentPhone"),
    studentParentContact: document.getElementById("studentParentContact"),
    studentEmail: document.getElementById("studentEmail"),
    studentBirthDate: document.getElementById("studentBirthDate"),
    studentFileNumber: document.getElementById("studentFileNumber"),
    studentFileStatus: document.getElementById("studentFileStatus"),
    studentStatus: document.getElementById("studentStatus"),
    studentRisk: document.getElementById("studentRisk"),
    studentAccountingStatus: document.getElementById("studentAccountingStatus"),
    studentRemarks2526: document.getElementById("studentRemarks2526"),
    studentFamilyStatus: document.getElementById("studentFamilyStatus"),
    studentHealthStatus: document.getElementById("studentHealthStatus"),
    studentRegistrationType: document.getElementById("studentRegistrationType"),
    studentOrphanStatus: document.getElementById("studentOrphanStatus"),
    studentAddress: document.getElementById("studentAddress"),
    studentNote: document.getElementById("studentNote"),
    studentCustomInfo: document.getElementById("studentCustomInfo"),
    studentNameLabel: document.getElementById("studentNameLabel"),
    studentGroupLabel: document.getElementById("studentGroupLabel"),
    studentCuratorLabel: document.getElementById("studentCuratorLabel"),
    studentPhoneLabel: document.getElementById("studentPhoneLabel"),
    studentParentContactLabel: document.getElementById("studentParentContactLabel"),
    studentEmailLabel: document.getElementById("studentEmailLabel"),
    studentBirthDateLabel: document.getElementById("studentBirthDateLabel"),
    studentFileNumberLabel: document.getElementById("studentFileNumberLabel"),
    studentFileStatusLabel: document.getElementById("studentFileStatusLabel"),
    studentStatusLabel: document.getElementById("studentStatusLabel"),
    studentRiskLabel: document.getElementById("studentRiskLabel"),
    studentAccountingStatusLabel: document.getElementById("studentAccountingStatusLabel"),
    studentRemarks2526Label: document.getElementById("studentRemarks2526Label"),
    studentFamilyStatusLabel: document.getElementById("studentFamilyStatusLabel"),
    studentHealthStatusLabel: document.getElementById("studentHealthStatusLabel"),
    studentRegistrationTypeLabel: document.getElementById("studentRegistrationTypeLabel"),
    studentOrphanStatusLabel: document.getElementById("studentOrphanStatusLabel"),
    studentAddressLabel: document.getElementById("studentAddressLabel"),
    studentNoteLabel: document.getElementById("studentNoteLabel"),
    studentCustomInfoLabel: document.getElementById("studentCustomInfoLabel"),
    studentRiskHint: document.getElementById("studentRiskHint"),
    studentCancelButton: document.getElementById("studentCancelButton"),
    studentSaveButton: document.getElementById("studentSaveButton"),
    eventModalOverlay: document.getElementById("eventModalOverlay"),
    eventModalTitle: document.getElementById("eventModalTitle"),
    eventForm: document.getElementById("eventForm"),
    eventTitle: document.getElementById("eventTitle"),
    eventGroup: document.getElementById("eventGroup"),
    eventCategory: document.getElementById("eventCategory"),
    eventDate: document.getElementById("eventDate"),
    eventStatus: document.getElementById("eventStatus"),
    eventOwner: document.getElementById("eventOwner"),
    eventParticipants: document.getElementById("eventParticipants"),
    eventDescription: document.getElementById("eventDescription"),
    eventTitleLabel: document.getElementById("eventTitleLabel"),
    eventGroupLabel: document.getElementById("eventGroupLabel"),
    eventCategoryLabel: document.getElementById("eventCategoryLabel"),
    eventDateFieldLabel: document.getElementById("eventDateFieldLabel"),
    eventStatusLabel: document.getElementById("eventStatusLabel"),
    eventOwnerLabel: document.getElementById("eventOwnerLabel"),
    eventParticipantsLabel: document.getElementById("eventParticipantsLabel"),
    eventDescriptionLabel: document.getElementById("eventDescriptionLabel"),
    eventCancelButton: document.getElementById("eventCancelButton"),
    eventSaveButton: document.getElementById("eventSaveButton"),
    aiModalOverlay: document.getElementById("aiModalOverlay"),
    aiModalTitle: document.getElementById("aiModalTitle"),
    aiStudentName: document.getElementById("aiStudentName"),
    aiAnalysisBody: document.getElementById("aiAnalysisBody"),
    aiCloseButton: document.getElementById("aiCloseButton"),
    adminAccountModalOverlay: document.getElementById("adminAccountModalOverlay"),
    adminAccountModalTitle: document.getElementById("adminAccountModalTitle"),
    adminAccountForm: document.getElementById("adminAccountForm"),
    adminAccountName: document.getElementById("adminAccountName"),
    adminAccountEmail: document.getElementById("adminAccountEmail"),
    adminAccountPassword: document.getElementById("adminAccountPassword"),
    adminAccountRole: document.getElementById("adminAccountRole"),
    adminAccountStudentRow: document.getElementById("adminAccountStudentRow"),
    adminAccountLinkedStudent: document.getElementById("adminAccountLinkedStudent"),
    adminAccountGroupRow: document.getElementById("adminAccountGroupRow"),
    adminAccountGroup: document.getElementById("adminAccountGroup"),
    adminAccountCuratorGroupBuilder: document.getElementById("adminAccountCuratorGroupBuilder"),
    adminAccountGroupMode: document.getElementById("adminAccountGroupMode"),
    adminAccountExistingGroupRow: document.getElementById("adminAccountExistingGroupRow"),
    adminAccountExistingGroup: document.getElementById("adminAccountExistingGroup"),
    adminAccountNewGroupRow: document.getElementById("adminAccountNewGroupRow"),
    adminAccountNewGroup: document.getElementById("adminAccountNewGroup"),
    adminAccountGroupHint: document.getElementById("adminAccountGroupHint"),
    adminAccountStatus: document.getElementById("adminAccountStatus"),
    adminAccountNameLabel: document.getElementById("adminAccountNameLabel"),
    adminAccountEmailLabel: document.getElementById("adminAccountEmailLabel"),
    adminAccountPasswordLabel: document.getElementById("adminAccountPasswordLabel"),
    adminAccountRoleLabel: document.getElementById("adminAccountRoleLabel"),
    adminAccountLinkedStudentLabel: document.getElementById("adminAccountLinkedStudentLabel"),
    adminAccountGroupLabel: document.getElementById("adminAccountGroupLabel"),
    adminAccountStatusLabel: document.getElementById("adminAccountStatusLabel"),
    adminAccountPasswordHint: document.getElementById("adminAccountPasswordHint"),
    adminAccountCancelButton: document.getElementById("adminAccountCancelButton"),
    adminAccountSaveButton: document.getElementById("adminAccountSaveButton"),
    importFileInput: document.getElementById("importFileInput"),
    toast: document.getElementById("toast"),
    views: [...document.querySelectorAll(".view")],
    modalCloseButtons: [...document.querySelectorAll("[data-close-modal]")],
  };
}

function initNeonEffects() {
  const glowSelector = [
    "button:not(:disabled)",
    ".nav-item",
    ".account-card",
    ".stat-card",
    ".page-btn:not(:disabled)",
    ".ftab",
    ".group-badge",
    ".event-card",
    ".action-btn:not(.disabled)",
    ".auth-tab",
    ".report-card",
  ].join(", ");

  document.addEventListener("click", (event) => {
    const target = event.target.closest(glowSelector);
    if (!target) {
      return;
    }
    target.classList.remove("neon-flash");
    void target.offsetWidth;
    target.classList.add("neon-flash");
    target.addEventListener(
      "animationend",
      () => target.classList.remove("neon-flash"),
      { once: true },
    );
  });
}

function bindEvents() {
  initNeonEffects();
  elements.logoutButton.addEventListener("click", logout);
  elements.languageSelect.addEventListener("change", (event) => {
    state.preferences.language = event.target.value;
    persist();
    renderAll();
  });
  elements.themeToggle.addEventListener("click", () => {
    state.preferences.theme = state.preferences.theme === "light" ? "dark" : "light";
    persist();
    applyPreferences();
    renderAll();
  });
  elements.navItems.forEach((item) => {
    item.addEventListener("click", () => {
      const nextView = item.dataset.view;
      if (!isCuratorOrAdmin() && nextView === "settings") {
        return;
      }
      if (nextView === "admin" && !isAdmin()) {
        return;
      }
      if (nextView === "curatorMaterials" && !canViewCuratorWorkspace()) {
        return;
      }
      if (nextView === "chat" && isCollegeAdministration()) {
        return;
      }
      if (nextView === "yearplan" && isAdmin()) {
        return;
      }
      ui.activeView = nextView;
      if (nextView === "admin") {
        refreshAdminPanel({ silent: true });
      }
      closeSidebar();
      renderAll();
    });
  });
  elements.menuButton.addEventListener("click", openSidebar);
  elements.sidebarClose.addEventListener("click", closeSidebar);
  elements.sidebarBackdrop.addEventListener("click", closeSidebar);
  elements.sidebarToggle?.addEventListener("click", toggleSidebarCollapse);
  elements.groupBadges.addEventListener("click", handleGroupBadgeClick);
  elements.primaryAction.addEventListener("click", runPrimaryAction);
  elements.secondaryAction.addEventListener("click", runSecondaryAction);
  elements.journalSearch.addEventListener("input", (event) => {
    ui.filters.journalSearch = event.target.value;
    ui.pages.journal = 1;
    renderJournal();
  });
  elements.studentSearch.addEventListener("input", (event) => {
    ui.filters.studentSearch = event.target.value;
    ui.pages.students = 1;
    renderStudents();
  });
  elements.eventSearch.addEventListener("input", (event) => {
    ui.filters.eventSearch = event.target.value;
    ui.pages.events = 1;
    renderEvents();
  });
  elements.adminSearch?.addEventListener("input", (event) => {
    ui.filters.adminSearch = event.target.value;
    renderAdmin();
  });
  elements.journalCategoryFilter.addEventListener("change", (event) => {
    ui.filters.journalCategory = event.target.value;
    ui.pages.journal = 1;
    renderJournal();
  });
  elements.studentStatusFilter.addEventListener("change", (event) => {
    ui.filters.studentStatus = event.target.value;
    ui.pages.students = 1;
    renderStudents();
  });
  elements.studentRiskFilter.addEventListener("change", (event) => {
    ui.filters.studentRisk = event.target.value;
    ui.pages.students = 1;
    renderStudents();
  });
  elements.studentAccountingFilter?.addEventListener("change", (event) => {
    ui.filters.studentAccounting = event.target.value;
    ui.pages.students = 1;
    renderStudents();
  });
  elements.studentRemarkFilter?.addEventListener("change", (event) => {
    ui.filters.studentRemark = event.target.value;
    ui.pages.students = 1;
    renderStudents();
  });
  elements.studentFamilyFilter?.addEventListener("change", (event) => {
    ui.filters.studentFamily = event.target.value;
    ui.pages.students = 1;
    renderStudents();
  });
  elements.studentHealthFilter?.addEventListener("change", (event) => {
    ui.filters.studentHealth = event.target.value;
    ui.pages.students = 1;
    renderStudents();
  });
  elements.studentRegistrationFilter?.addEventListener("change", (event) => {
    ui.filters.studentRegistration = event.target.value;
    ui.pages.students = 1;
    renderStudents();
  });
  elements.studentOrphanFilter?.addEventListener("change", (event) => {
    ui.filters.studentOrphan = event.target.value;
    ui.pages.students = 1;
    renderStudents();
  });
  elements.eventStatusFilter.addEventListener("change", (event) => {
    ui.filters.eventStatus = event.target.value;
    ui.pages.events = 1;
    renderEvents();
  });
  elements.eventCategoryFilter.addEventListener("change", (event) => {
    ui.filters.eventCategory = event.target.value;
    ui.pages.events = 1;
    renderEvents();
  });
  elements.adminRoleFilter?.addEventListener("change", (event) => {
    ui.filters.adminRole = event.target.value;
    renderAdmin();
  });
  elements.adminSourceFilter?.addEventListener("change", (event) => {
    ui.filters.adminSource = event.target.value;
    renderAdmin();
  });
  elements.adminActiveFilter?.addEventListener("change", (event) => {
    ui.filters.adminActive = event.target.value;
    renderAdmin();
  });
  [elements.journalFilterAll, elements.journalFilterAchievements, elements.journalFilterViolations].forEach((button) => {
    button.addEventListener("click", () => {
      ui.filters.journalType = button.dataset.journalType;
      ui.filters.journalCategory = "all";
      ui.pages.journal = 1;
      renderJournal();
    });
  });
  elements.entryTypeAchievement.addEventListener("click", () => {
    ui.selectedEntryType = "achievement";
    updateEntryTypeButtons();
    renderEntryCategoryOptions();
    elements.entryPoints.value = 5;
  });
  elements.entryTypeViolation.addEventListener("click", () => {
    ui.selectedEntryType = "violation";
    updateEntryTypeButtons();
    renderEntryCategoryOptions();
    elements.entryPoints.value = -3;
  });
  elements.entryForm.addEventListener("submit", handleEntrySubmit);
  [
    elements.studentName,
    elements.studentGroup,
    elements.studentCurator,
    elements.studentPhone,
    elements.studentParentContact,
    elements.studentEmail,
    elements.studentFileNumber,
    elements.studentFileStatus,
    elements.studentStatus,
    elements.studentAccountingStatus,
    elements.studentRemarks2526,
    elements.studentFamilyStatus,
    elements.studentHealthStatus,
    elements.studentRegistrationType,
    elements.studentOrphanStatus,
    elements.studentAddress,
    elements.studentNote,
    elements.studentCustomInfo,
  ].forEach((field) => {
    field?.addEventListener("input", updateStudentRiskPreview);
    field?.addEventListener("change", updateStudentRiskPreview);
  });
  elements.studentForm.addEventListener("submit", handleStudentSubmit);
  elements.eventForm.addEventListener("submit", handleEventSubmit);
  elements.profileForm.addEventListener("submit", handleProfileSubmit);
  elements.journalTableBody.addEventListener("click", handleJournalTableAction);
  elements.studentTableBody.addEventListener("click", handleStudentTableAction);
  elements.eventGrid.addEventListener("click", handleEventCardAction);
  elements.materialsGrid?.addEventListener("click", handleMaterialCardClick);
  elements.materialsDetail?.addEventListener("click", handleMaterialDeleteAction);
  elements.materialsDetail?.addEventListener("submit", handleMaterialFolderFilesSubmit);
  elements.materialsUploadForm?.addEventListener("submit", handleMaterialUploadSubmit);
  elements.chatThreadList?.addEventListener("click", handleChatThreadClick);
  elements.chatForm?.addEventListener("submit", handleChatSubmit);
  elements.chatClearButton?.addEventListener("click", clearActiveChat);
  elements.chatMediaInput?.addEventListener("change", renderChatAttachmentPreview);
  elements.adminAccountTableBody?.addEventListener("click", handleAdminAccountTableAction);
  elements.journalPageBtns.addEventListener("click", handlePageClick);
  elements.studentPageBtns.addEventListener("click", handlePageClick);
  elements.eventPageBtns.addEventListener("click", handlePageClick);
  elements.adminAccountForm?.addEventListener("submit", handleAdminAccountSubmit);
  elements.adminAccountRole?.addEventListener("change", updateAdminAccountRoleState);
  elements.adminAccountLinkedStudent?.addEventListener("change", updateAdminAccountRoleState);
  elements.adminAccountGroupMode?.addEventListener("change", updateAdminAccountGroupMode);
  elements.adminAccountExistingGroup?.addEventListener("change", updateAdminAccountGroupMode);
  elements.modalCloseButtons.forEach((button) => {
    button.addEventListener("click", () => closeModal(button.dataset.closeModal));
  });
  [elements.entryModalOverlay, elements.studentModalOverlay, elements.eventModalOverlay, elements.aiModalOverlay, elements.adminAccountModalOverlay].forEach((overlay) => {
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) {
        closeModal(overlay.id);
      }
    });
  });
  elements.generateAiReportInline.addEventListener("click", generateAiGroupReport);
  elements.printReportInline.addEventListener("click", () => window.print());
  elements.downloadReportInline.addEventListener("click", downloadReportTxt);
  elements.exportJsonButton?.addEventListener("click", exportJson);
  elements.exportCsvButton.addEventListener("click", exportJournalCsv);
  elements.exportStudentsCsvButton.addEventListener("click", exportStudentsCsv);
  elements.importJsonButton.addEventListener("click", () => elements.importFileInput.click());
  elements.restoreDemoButton.addEventListener("click", restoreDemoData);
  elements.clearStorageButton.addEventListener("click", clearLocalChanges);
  elements.settingsAccountList?.addEventListener("click", handleSettingsAccountAction);
  elements.importFileInput.addEventListener("change", handleImportFile);
}

function buildDemoState() {
  const students = [];

  const is22Names = [
    "Алферова Анна Александровна",
    "Аманкелдин Саид Аманкелдіұлы",
    "Асанов Саят Жаксилик Оглы",
    "Әлібек Рауан Бағланұлы",
    "Бадирова Аяжан Маратовна",
    "Байжан Дінмұхаммед Бахытұлы",
    "Басымбек Ерасыл Димашбекұлы",
    "Беляков Владимир Дмитриевич",
    "Буравов Данил Константинович",
    "Гордиенко Семен Викторович",
    "Еспаева Арина Денисовна",
    "Ешпанов Булат Нурланович",
    "Змагамбетов Алан Серикович",
    "Карасев Кирилл Владимирович",
    "Кенесарин Рамазан Айтжанұлы",
    "Марченко Савелий Юрьевич",
    "Пак Андрей Аркадьевич",
    "Саин Батырхан Азаматулы",
    "Смагулов Руслан Женисович",
    "Смағұлов Ерасыл Нұрланұлы",
    "Темиргазиев Амирхан Русланұлы",
    "Тұрағалды Мирас Ерсынович",
    "Усенко Лия Сергеевна",
    "Пивнев Игорь Анатольевич",
    "Мусиала Джамал",
  ];

  is22Names.forEach((name, index) => {
    const id = `is22b-${String(index + 1).padStart(2, "0")}`;
    students.push(
      makeStudent(id, name, "ИС22-4Б", {
        email: id === "is22b-15" ? "ramazan.ken@scm.local" : id === "is22b-13" ? "alan.zma@scm.local" : "",
        fileNumber: `ИС22-4Б-${String(index + 1).padStart(3, "0")}`,
        status: ["is22b-12", "is22b-19", "is22b-20"].includes(id)
          ? "support"
          : ["is22b-15", "is22b-21"].includes(id)
            ? "monitoring"
            : "active",
        risk: ["is22b-19", "is22b-20"].includes(id)
          ? "high"
          : ["is22b-12", "is22b-15", "is22b-21"].includes(id)
            ? "medium"
            : "low",
        note: TEXT.ru["misc.personalFileCreated"],
      }),
    );
  });

  students.forEach((student) => {
    if (!student.note) {
      student.note = TEXT.ru["misc.personalFileCreated"];
    }
  });

  const events = [
    makeEvent("evt-03", "Кураторский час: академическая честность", "ИС22-4Б", {
      category: "prevention",
      status: "completed",
      owner: DEFAULT_CURATOR_NAME,
      participants: 24,
      date: "2026-04-02",
      description: "Беседа о дисциплине, посещаемости и правилах колледжа.",
    }),
    makeEvent("evt-04", "Волонтерская акция помощи приюту", "ИС22-4Б", {
      category: "volunteering",
      status: "completed",
      owner: DEFAULT_CURATOR_NAME,
      participants: 14,
      date: "2026-04-10",
      description: "Сбор вещей и адресная помощь городскому приюту.",
    }),
    makeEvent("evt-05", "Творческий вечер группы", "ИС22-4Б", {
      category: "culture",
      status: "planned",
      owner: DEFAULT_CURATOR_NAME,
      participants: 18,
      date: "2026-05-18",
      description: "Концерт и выставка творческих работ студентов группы.",
    }),
    makeEvent("evt-06", "Профориентационная встреча с выпускниками", EVENT_GROUP_ALL, {
      category: "career",
      status: "planned",
      owner: "SCM College",
      participants: 60,
      date: "2026-05-22",
      description: "Открытая встреча со студентами всех учебных групп.",
    }),
  ];

  const entries = [
    makeEntry("rec-09", "is22b-15", "achievement", "science", 9, "2026-04-04", {
      eventId: "evt-03",
      description: "Подготовил доклад по академической честности для группы.",
      measure: "Рекомендован к участию в научной конференции.",
    }),
    makeEntry("rec-10", "is22b-13", "achievement", "sport", 7, "2026-04-08", {
      description: "Активное участие в спортивной подготовке группы.",
      measure: "Назначен ответственным за спортивный сектор группы.",
    }),
    makeEntry("rec-11", "is22b-12", "violation", "tardiness", -2, "2026-04-11", {
      eventId: "evt-03",
      description: "Систематические опоздания на кураторский час.",
      measure: "Проведена индивидуальная беседа.",
    }),
    makeEntry("rec-12", "is22b-20", "violation", "absence", -4, "2026-04-13", {
      description: "Пропуск занятий без подтверждающих документов.",
      measure: "Поставлен на дополнительный контроль посещаемости.",
    }),
    makeEntry("rec-13", "is22b-18", "achievement", "social", 6, "2026-04-14", {
      eventId: "evt-04",
      description: "Координировал участие группы в волонтерской акции.",
      measure: "Отмечен куратором на собрании группы.",
    }),
    makeEntry("rec-14", "is22b-23", "achievement", "creativity", 5, "2026-04-16", {
      eventId: "evt-05",
      description: "Подготовила творческий номер к вечеру группы.",
      measure: "Включена в организационный актив.",
    }),
  ];

  return normalizeState({
    preferences: {
      language: "ru",
      theme: "light",
    },
    session: {
      accountId: "",
    },
    profile: {
      collegeName: "SCM College",
      curatorName: DEFAULT_CURATOR_NAME,
      curatorRole: "Куратор группы ИС22-4Б",
      semester: "2025-2026 учебный год",
      reportNote: "Система используется для фиксации воспитательной работы, личных дел и сопровождения студентов.",
    },
    accounts: DEFAULT_ACCOUNTS,
    students,
    events,
    entries,
    messages: [],
    materials: [],
  });
}

function makeStudent(id, name, group, overrides = {}) {
  const personalFile = getPersonalFileDefaults(id);
  const care = getStudentCareDefaults(id);
  return {
    id,
    name,
    group,
    curator: overrides.curator || DEFAULT_CURATOR_NAME,
    phone: overrides.phone || "",
    parentContact: overrides.parentContact || "",
    email: overrides.email || "",
    birthDate: overrides.birthDate || "",
    fileNumber: overrides.fileNumber || "",
    fileStatus: overrides.fileStatus || "open",
    personalFileName: overrides.personalFileName || personalFile.personalFileName,
    personalFileUrl: overrides.personalFileUrl || personalFile.personalFileUrl,
    address: overrides.address || "",
    status: overrides.status || "active",
    risk: overrides.risk || "low",
    note: overrides.note || "",
    accountingStatus: overrides.accountingStatus || care.accountingStatus,
    remarks2526: overrides.remarks2526 || care.remarks2526,
    familyStatus: overrides.familyStatus || care.familyStatus,
    healthStatus: overrides.healthStatus || care.healthStatus,
    registrationType: overrides.registrationType || care.registrationType,
    orphanStatus: overrides.orphanStatus || care.orphanStatus,
    customInfo: overrides.customInfo || care.customInfo,
  };
}

function makeEvent(id, title, group, overrides = {}) {
  return {
    id,
    title,
    group,
    category: overrides.category || "culture",
    date: overrides.date || today(),
    owner: overrides.owner || DEFAULT_CURATOR_NAME,
    status: overrides.status || "planned",
    participants: Number(overrides.participants || 0),
    description: overrides.description || "",
  };
}

function makeEntry(id, studentId, type, category, points, date, overrides = {}) {
  return {
    id,
    studentId,
    eventId: overrides.eventId || "",
    type,
    category,
    description: overrides.description || "",
    measure: overrides.measure || "",
    points: Number(points),
    date: date || today(),
  };
}

function mapDefs(defs) {
  return Object.fromEntries(defs.map((item) => [item.key, item]));
}

function t(key, vars = {}) {
  const language = getLanguage();
  let value = TEXT[language]?.[key] ?? TEXT.ru[key] ?? key;
  Object.entries(vars).forEach(([name, replacement]) => {
    value = value.replaceAll(`{${name}}`, String(replacement));
  });
  return value;
}

function getLanguage() {
  return LANGUAGES.includes(state.preferences?.language) ? state.preferences.language : "ru";
}

function enumLabel(definition, key) {
  if (!key) {
    return "";
  }
  if (definition === "studentStatus") {
    return STUDENT_STATUS_MAP[key]?.labels[getLanguage()] || STUDENT_STATUS_MAP.active.labels[getLanguage()];
  }
  if (definition === "risk") {
    return RISK_MAP[key]?.labels[getLanguage()] || RISK_MAP.low.labels[getLanguage()];
  }
  if (definition === "accountingStatus") {
    return ACCOUNTING_STATUS_MAP[key]?.labels[getLanguage()] || ACCOUNTING_STATUS_MAP.none.labels[getLanguage()];
  }
  if (definition === "remarkStatus") {
    return REMARK_STATUS_MAP[key]?.labels[getLanguage()] || REMARK_STATUS_MAP.none.labels[getLanguage()];
  }
  if (definition === "familyStatus") {
    return FAMILY_STATUS_MAP[key]?.labels[getLanguage()] || FAMILY_STATUS_MAP.standard.labels[getLanguage()];
  }
  if (definition === "healthStatus") {
    return HEALTH_STATUS_MAP[key]?.labels[getLanguage()] || HEALTH_STATUS_MAP.standard.labels[getLanguage()];
  }
  if (definition === "registrationType") {
    return REGISTRATION_TYPE_MAP[key]?.labels[getLanguage()] || REGISTRATION_TYPE_MAP.urban.labels[getLanguage()];
  }
  if (definition === "orphanStatus") {
    return ORPHAN_STATUS_MAP[key]?.labels[getLanguage()] || ORPHAN_STATUS_MAP.none.labels[getLanguage()];
  }
  if (definition === "eventStatus") {
    return EVENT_STATUS_MAP[key]?.labels[getLanguage()] || EVENT_STATUS_MAP.planned.labels[getLanguage()];
  }
  if (definition === "fileStatus") {
    return FILE_STATUS_MAP[key]?.labels[getLanguage()] || FILE_STATUS_MAP.open.labels[getLanguage()];
  }
  if (definition === "eventCategory") {
    return EVENT_CATEGORY_MAP[key]?.labels[getLanguage()] || key;
  }
  if (definition === "entryCategory") {
    return ENTRY_CATEGORY_MAP[key]?.labels[getLanguage()] || key;
  }
  if (definition === "entryType") {
    return ENTRY_TYPE_DEFS[key]?.labels[getLanguage()] || key;
  }
  if (definition === "role") {
    return ROLE_LABELS[key]?.[getLanguage()] || key;
  }
  return key;
}

function uid(prefix) {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function today() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function normalizeDateValue(value) {
  if (!value) {
    return today();
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }
  const parsed = parseDateInput(value);
  if (Number.isNaN(parsed.getTime())) {
    return today();
  }
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const day = String(parsed.getDate()).padStart(2, "0");
  return `${parsed.getFullYear()}-${month}-${day}`;
}

function parseDateInput(value) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
  }
  return new Date(value);
}

function formatDate(value) {
  const locale = getLanguage() === "kz" ? "kk-KZ" : getLanguage() === "en" ? "en-US" : "ru-RU";
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parseDateInput(value));
}

function csvCell(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatPoints(value) {
  return value > 0 ? `+${value}` : `${value}`;
}

function migrateCuratorName(value) {
  const normalized = String(value || "").trim();
  if (!normalized || LEGACY_CURATOR_NAMES.includes(normalized)) {
    return DEFAULT_CURATOR_NAME;
  }
  return normalized;
}

function getLinkedStudentDefaults(studentId) {
  return LINKED_STUDENT_DEFAULTS[String(studentId || "")] || null;
}

function getPersonalFileDefaults(studentId) {
  const fileName = PERSONAL_FILE_BY_STUDENT_ID[String(studentId || "")];
  if (!fileName) {
    return { personalFileName: "", personalFileUrl: "" };
  }
  return {
    personalFileName: fileName,
    personalFileUrl: `${PERSONAL_FILE_BASE_URL}/${encodeURIComponent(String(studentId))}.docx`,
  };
}

function getStudentCareDefaults(studentId) {
  return {
    accountingStatus: "none",
    remarks2526: "",
    familyStatus: "standard",
    healthStatus: "standard",
    registrationType: "urban",
    orphanStatus: "none",
    customInfo: "",
    ...(STUDENT_CARE_DEFAULTS[String(studentId)] || {}),
  };
}

function riskClass(risk) {
  if (risk === "high") {
    return "risk-high";
  }
  if (risk === "medium") {
    return "risk-medium";
  }
  return "risk-low";
}

function getStudentJournalEntries(studentId) {
  return state.entries.filter((entry) => entry.studentId === studentId);
}

function getStudentRiskAssessment(student) {
  if (!student) {
    return {
      level: "low",
      score: 0,
      reasons: [],
      balance: 0,
      achievements: 0,
      violations: 0,
      records: 0,
      flags: {
        missingContacts: false,
        missingPersonalFile: false,
        negativeBalance: false,
      },
    };
  }

  const entries = getStudentJournalEntries(student.id);
  const achievements = entries.filter((entry) => entry.type === "achievement").length;
  const violations = entries.filter((entry) => entry.type === "violation").length;
  const balance = entries.reduce((sum, entry) => sum + Number(entry.points || 0), 0);
  const directContacts = [student.phone, student.parentContact].filter((value) => String(value || "").trim()).length;
  const allContacts = [student.phone, student.parentContact, student.email].filter((value) => String(value || "").trim()).length;
  const hasPersonalFile = Boolean(student.personalFileUrl || student.personalFileName || student.fileNumber);
  const reasons = [];
  let score = 0;

  if (balance <= -8) {
    score += 4;
    reasons.push(t("risk.reason.balanceHighNegative"));
  } else if (balance < 0) {
    score += 2;
    reasons.push(t("risk.reason.balanceNegative"));
  }

  if (violations >= 3) {
    score += 3;
    reasons.push(t("risk.reason.violationsMany"));
  } else if (violations >= 1) {
    score += 1;
    reasons.push(t("risk.reason.violationsPresent"));
  }

  if (student.status === "support") {
    score += 2;
    reasons.push(t("risk.reason.statusSupport"));
  } else if (student.status === "monitoring") {
    score += 1;
    reasons.push(t("risk.reason.statusMonitoring"));
  }

  if (allContacts === 0) {
    score += 1;
    reasons.push(t("risk.reason.noContacts"));
  } else if (directContacts === 0) {
    score += 1;
    reasons.push(t("risk.reason.partialContacts"));
  }

  if (!hasPersonalFile) {
    score += 1;
    reasons.push(t("risk.reason.noPersonalFile"));
  }

  if (student.accountingStatus && student.accountingStatus !== "none") {
    score += student.accountingStatus === "city" ? 3 : 2;
    reasons.push(t("risk.reason.accounting"));
  }

  if (getRemarkStatus(student) === "has") {
    score += 2;
    reasons.push(t("risk.reason.remarks"));
  }

  if (student.healthStatus === "disability") {
    score += 1;
    reasons.push(t("risk.reason.health"));
  }

  if (student.orphanStatus && student.orphanStatus !== "none") {
    score += 2;
    reasons.push(t("risk.reason.orphan"));
  }

  if (achievements === 0 && violations > 0) {
    score += 1;
    reasons.push(t("risk.reason.noPositiveDynamics"));
  }

  if (!entries.length && student.status !== "active") {
    score += 1;
    reasons.push(t("risk.reason.noRecords"));
  }

  const uniqueReasons = [...new Set(reasons)];
  const level = score >= 6 ? "high" : score >= 3 ? "medium" : "low";

  return {
    level,
    score,
    reasons: uniqueReasons,
    balance,
    achievements,
    violations,
    records: entries.length,
    flags: {
      missingContacts: allContacts === 0,
      missingPersonalFile: !hasPersonalFile,
      negativeBalance: balance < 0,
    },
  };
}

function getStudentsWithRiskData(students = getScopeStudents()) {
  return students.map((student) => {
    const assessment = getStudentRiskAssessment(student);
    return {
      ...student,
      riskAssessment: assessment,
      autoRisk: assessment.level,
      balance: assessment.balance,
    };
  });
}

function formatRiskReasons(reasons = [], limit = 2) {
  if (!reasons.length) {
    return t("misc.noRiskSignals");
  }
  return reasons.slice(0, limit).join("; ");
}

function buildStudentDraft() {
  return normalizeStudent({
    id: ui.editing.studentId || "__draft-student__",
    name: elements.studentName?.value?.trim() || "",
    group: elements.studentGroup?.value?.trim() || DEFAULT_GROUP,
    curator: elements.studentCurator?.value?.trim() || state.profile.curatorName,
    phone: elements.studentPhone?.value?.trim() || "",
    parentContact: elements.studentParentContact?.value?.trim() || "",
    email: elements.studentEmail?.value?.trim() || "",
    birthDate: elements.studentBirthDate?.value || "",
    fileNumber: elements.studentFileNumber?.value?.trim() || "",
    fileStatus: elements.studentFileStatus?.value || "open",
    personalFileName: elements.studentFileNumber?.value?.trim() || "",
    address: elements.studentAddress?.value?.trim() || "",
    status: elements.studentStatus?.value || "active",
    note: elements.studentNote?.value?.trim() || "",
    accountingStatus: elements.studentAccountingStatus?.value || "none",
    remarks2526: elements.studentRemarks2526?.value?.trim() || "",
    familyStatus: elements.studentFamilyStatus?.value || "standard",
    healthStatus: elements.studentHealthStatus?.value || "standard",
    registrationType: elements.studentRegistrationType?.value || "urban",
    orphanStatus: elements.studentOrphanStatus?.value || "none",
    customInfo: elements.studentCustomInfo?.value?.trim() || "",
  });
}

function updateStudentRiskPreview() {
  if (!elements.studentRisk) {
    return;
  }
  const assessment = getStudentRiskAssessment(buildStudentDraft());
  elements.studentRisk.value = assessment.level;
  if (elements.studentRiskHint) {
    elements.studentRiskHint.textContent = `${t("hint.studentRiskAuto")} ${t("misc.riskScore")}: ${assessment.score}. ${formatRiskReasons(assessment.reasons, 3)}`;
  }
}

function getInitials(value) {
  return String(value || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

function normalizeAccount(input = {}) {
  const accountId = String(input.id || "").trim();
  const source = isDefaultAccountId(accountId) || input.source === "demo" ? "demo" : "registered";
  const role = accountId === "acc-college-admin"
    ? "college_admin"
    : ACCOUNT_ROLES.includes(input.role) ? input.role : "student";
  const defaultAccount = DEFAULT_ACCOUNTS.find((account) => account.id === accountId);
  return {
    id: accountId,
    userId: String(input.userId || (!isDefaultAccountId(accountId) && accountId.startsWith("acc-") ? accountId.slice(4) : "")).trim(),
    role,
    name: String(defaultAccount?.name || input.name || "").trim(),
    email: String(defaultAccount?.email || input.email || "").trim(),
    password: String(input.password || ""),
    linkedStudentId: role === "student" ? String(input.linkedStudentId || "").trim() : "",
    group: String(defaultAccount?.group || input.group || "").trim(),
    isActive: input.isActive !== false,
    source,
    isDemo: Boolean(input.isDemo || source === "demo"),
    createdAt: String(input.createdAt || "").trim(),
  };
}

function normalizeState(input) {
  const demo = buildDemoStateBase();
  const students = Array.isArray(input?.students) && input.students.length ? input.students : demo.students;
  const events = Array.isArray(input?.events) && input.events.length ? input.events : demo.events;
  const entries = Array.isArray(input?.entries) && input.entries.length ? input.entries : demo.entries;
  const accountsMap = new Map();
  DEFAULT_ACCOUNTS.forEach((account) => {
    accountsMap.set(account.id, normalizeAccount(account));
  });
  if (Array.isArray(input?.accounts)) {
    input.accounts.forEach((account) => {
      const normalized = normalizeAccount({
        ...(accountsMap.get(String(account?.id || "").trim()) || {}),
        ...account,
      });
      if (normalized.id) {
        accountsMap.set(normalized.id, normalized);
      }
    });
  }
  const accounts = [...accountsMap.values()];
  const sessionAccountId = accounts.some((account) => account.id === input?.session?.accountId)
    ? input.session.accountId
    : "";

  const profile = {
    collegeName: input?.profile?.collegeName || demo.profile.collegeName,
    curatorName: migrateCuratorName(input?.profile?.curatorName || demo.profile.curatorName),
    curatorRole: input?.profile?.curatorRole || demo.profile.curatorRole,
    semester: input?.profile?.semester || demo.profile.semester,
    reportNote: input?.profile?.reportNote || demo.profile.reportNote,
  };
  const yearPlan = Array.isArray(input?.yearPlan) ? input.yearPlan : defaultYearPlan();
  const materials = Array.isArray(input?.materials)
    ? input.materials.map(normalizeMaterialSection).filter((material) => material.id && material.title)
    : [];
  const groupWorkspaces = normalizeGroupWorkspaces(input?.groupWorkspaces, {
    profile,
    yearPlan,
    materials,
    deletedMaterialIds: input?.deletedMaterialIds,
    deletedMaterialFileHrefs: input?.deletedMaterialFileHrefs,
  });

  return {
    demoRevision: Number(input?.demoRevision || 0),
    preferences: {
      language: LANGUAGES.includes(input?.preferences?.language) ? input.preferences.language : demo.preferences.language,
      theme: THEMES.includes(input?.preferences?.theme) ? input.preferences.theme : demo.preferences.theme,
    },
    session: {
      accountId: sessionAccountId,
    },
    profile,
    accounts,
    students: students.map(normalizeStudent),
    events:   events.map(normalizeEvent),
    entries:  entries.map(normalizeEntry),
    messages: Array.isArray(input?.messages)
      ? input.messages.map(normalizeMessage).filter((message) => message.studentId && (message.text || message.attachments.length))
      : [],
    yearPlan,
    materials,
    groupWorkspaces,
    deletedMaterialIds: normalizeStringList(input?.deletedMaterialIds),
    deletedMaterialFileHrefs: normalizeStringList(input?.deletedMaterialFileHrefs),
  };
}

function buildDemoStateBase() {
  return {
    demoRevision: 0,
    preferences: { language: "ru", theme: "light" },
    session: { accountId: "" },
    profile: {
      collegeName: "SCM College",
      curatorName: DEFAULT_CURATOR_NAME,
      curatorRole: "Куратор группы ИС22-4Б",
      semester: "2025-2026 учебный год",
      reportNote: "Система используется для фиксации воспитательной работы, личных дел и сопровождения студентов.",
    },
    students: [],
    events: [],
    entries: [],
    messages: [],
    materials: [],
    groupWorkspaces: {},
    deletedMaterialIds: [],
    deletedMaterialFileHrefs: [],
  };
}

function buildPublicState() {
  const demoStudents = DEFAULT_ACCOUNTS
    .filter((account) => account.linkedStudentId)
    .map((account) => normalizeStudent({
      id: account.linkedStudentId,
      name: account.name,
      email: account.email,
      group: DEFAULT_GROUP,
    }));

  return normalizeState({
    ...buildDemoStateBase(),
    accounts: DEFAULT_ACCOUNTS,
    students: demoStudents,
    events: [],
    entries: [],
    messages: [],
    yearPlan: defaultYearPlan(),
    materials: [],
    deletedMaterialIds: [],
    deletedMaterialFileHrefs: [],
  });
}

function normalizeStudent(student) {
  const seeded = getLinkedStudentDefaults(student?.id);
  const personalFile = getPersonalFileDefaults(student?.id);
  const care = getStudentCareDefaults(student?.id);
  const rawAccountingStatus = student?.accountingStatus === "prevention" ? "city" : (student?.accountingStatus || student?.accounting || care.accountingStatus);
  const registrationSource = student?.registrationType || student?.residenceType || care.registrationType;
  const rawRegistrationType = ["rural", "nonresident"].includes(registrationSource) ? "nonresident" : registrationSource;
  const rawOrphanStatus = student?.orphanStatus === "orphan" ? "care" : (student?.orphanStatus || care.orphanStatus);
  return {
    id: String(student?.id || uid("student")),
    name: student?.name || seeded?.name || student?.fullName || "Без имени",
    group: String(student?.group || student?.groupName || DEFAULT_GROUP).trim() || DEFAULT_GROUP,
    curator: migrateCuratorName(student?.curator || DEFAULT_CURATOR_NAME),
    phone: student?.phone || seeded?.phone || "",
    parentContact: student?.parentContact || student?.parent || "",
    email: student?.email || seeded?.email || "",
    birthDate: student?.birthDate ? normalizeDateValue(student.birthDate) : "",
    fileNumber: student?.fileNumber || "",
    fileStatus: matchDefKey(student?.fileStatus, FILE_STATUS_DEFS, "open"),
    personalFileName: student?.personalFileName || personalFile.personalFileName,
    personalFileUrl: student?.personalFileUrl || personalFile.personalFileUrl,
    address: student?.address || seeded?.address || "",
    status: matchDefKey(student?.status || seeded?.status, STUDENT_STATUS_DEFS, "active"),
    risk: matchDefKey(student?.risk || student?.riskLevel || seeded?.risk, RISK_DEFS, "low"),
    note: student?.note || seeded?.note || "",
    accountingStatus: matchDefKey(rawAccountingStatus, ACCOUNTING_STATUS_DEFS, "none"),
    remarks2526: String(student?.remarks2526 || student?.remarks || care.remarks2526 || ""),
    familyStatus: matchDefKey(student?.familyStatus || care.familyStatus, FAMILY_STATUS_DEFS, "standard"),
    healthStatus: matchDefKey(student?.healthStatus || care.healthStatus, HEALTH_STATUS_DEFS, "standard"),
    registrationType: matchDefKey(rawRegistrationType, REGISTRATION_TYPE_DEFS, "urban"),
    orphanStatus: matchDefKey(rawOrphanStatus, ORPHAN_STATUS_DEFS, "none"),
    customInfo: String(student?.customInfo || student?.extraInfo || care.customInfo || ""),
  };
}

function defaultYearPlan() {
  return ["Сентябрь","Октябрь","Ноябрь","Декабрь","Январь","Февраль","Март","Апрель","Май","Июнь"]
    .map(month => ({ month, goals:"", tasks:"", result:"", done:false }));
}

function normalizeEvent(eventItem) {
  return {
    id: String(eventItem?.id || uid("event")),
    title: eventItem?.title || "Без названия",
    group: normalizeGroupValue(eventItem?.group || eventItem?.groupName || DEFAULT_GROUP),
    category: matchDefKey(eventItem?.category, EVENT_CATEGORY_DEFS, "culture"),
    date: normalizeDateValue(eventItem?.date),
    owner: migrateCuratorName(eventItem?.owner || DEFAULT_CURATOR_NAME),
    status: matchDefKey(eventItem?.status, EVENT_STATUS_DEFS, "planned"),
    participants: Number(eventItem?.participants || 0),
    description: eventItem?.description || "",
  };
}

function normalizeEntry(entry) {
  const type = entry?.type === "violation" ? "violation" : entry?.type === "achievement" ? "achievement" : Number(entry?.points) < 0 ? "violation" : "achievement";
  const categories = ENTRY_CATEGORY_DEFS[type];
  return {
    id: String(entry?.id || uid("entry")),
    studentId: String(entry?.studentId || ""),
    eventId: String(entry?.eventId || ""),
    type,
    category: matchDefKey(entry?.category, categories, categories[0].key),
    description: entry?.description || entry?.desc || "",
    measure: entry?.measure || entry?.note || "",
    points: Number(entry?.points ?? (type === "achievement" ? 5 : -3)),
    date: normalizeDateValue(entry?.date),
  };
}

function normalizeMessage(message = {}) {
  const rawChannel = String(message.channel || "").trim();
  const channel = CHAT_CONTACTS[rawChannel] || rawChannel.startsWith("student:")
    ? rawChannel
    : "curator";
  const text = String(message.text || "").trim();
  return {
    id: String(message.id || uid("message")),
    channel,
    studentId: String(message.studentId || "").trim(),
    fromAccountId: String(message.fromAccountId || "").trim(),
    fromRole: ACCOUNT_ROLES.includes(message.fromRole) ? message.fromRole : "student",
    fromName: String(message.fromName || "").trim(),
    text,
    createdAt: String(message.createdAt || new Date().toISOString()),
    readBy: Array.isArray(message.readBy) ? [...new Set(message.readBy.map((item) => String(item)))] : [],
    attachments: Array.isArray(message.attachments)
      ? message.attachments
          .map((file) => ({
            name: String(file?.name || "file"),
            type: String(file?.type || "application/octet-stream"),
            size: Number(file?.size || 0),
            dataUrl: String(file?.dataUrl || ""),
          }))
          .filter((file) => file.dataUrl)
      : [],
  };
}

function normalizeMaterialSection(material = {}) {
  const files = Array.isArray(material.files)
    ? material.files
        .map((file) => ({
          name: String(file?.name || "Файл").trim(),
          href: String(file?.href || "").trim(),
          type: String(file?.type || "FILE").trim().toUpperCase() || "FILE",
          size: Number(file?.size || 0),
        }))
        .filter((file) => file.href)
    : [];

  return {
    id: String(material.id || uid("material")).trim(),
    tone: ["blue", "green", "yellow"].includes(material.tone) ? material.tone : "blue",
    title: String(material.title || "Новый раздел").trim(),
    subtitle: String(material.subtitle || "").trim(),
    description: String(material.description || "").trim(),
    files,
    uploadedAt: String(material.uploadedAt || ""),
  };
}

function normalizeGroupWorkspace(workspace = {}, group = DEFAULT_GROUP, fallback = {}) {
  const profile = workspace.profile || fallback.profile || {};
  return {
    group: String(group || DEFAULT_GROUP).trim() || DEFAULT_GROUP,
    profile: {
      collegeName: String(profile.collegeName || "SCM College"),
      curatorName: String(profile.curatorName || ""),
      curatorRole: String(profile.curatorRole || `Куратор группы ${group}`),
      semester: String(profile.semester || "2025-2026 учебный год"),
      reportNote: String(profile.reportNote || ""),
    },
    yearPlan: Array.isArray(workspace.yearPlan || fallback.yearPlan)
      ? (workspace.yearPlan || fallback.yearPlan).map((month) => ({
          month: String(month?.month || ""),
          goals: String(month?.goals || ""),
          tasks: String(month?.tasks || ""),
          result: String(month?.result || ""),
          done: Boolean(month?.done),
        }))
      : defaultYearPlan(),
    materials: Array.isArray(workspace.materials || fallback.materials)
      ? (workspace.materials || fallback.materials).map(normalizeMaterialSection).filter((material) => material.id && material.title)
      : [],
    curatorRecords: cloneSerializableObject(workspace.curatorRecords || fallback.curatorRecords),
    deletedMaterialIds: normalizeStringList(workspace.deletedMaterialIds || fallback.deletedMaterialIds),
    deletedMaterialFileHrefs: normalizeStringList(workspace.deletedMaterialFileHrefs || fallback.deletedMaterialFileHrefs),
  };
}

function cloneSerializableObject(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }
  try {
    return JSON.parse(JSON.stringify(value));
  } catch {
    return {};
  }
}

function normalizeGroupWorkspaces(input = {}, defaultWorkspace = {}) {
  const workspaces = {};
  if (input && typeof input === "object" && !Array.isArray(input)) {
    Object.entries(input).forEach(([group, workspace]) => {
      const normalizedGroup = String(group || "").trim();
      if (normalizedGroup && normalizedGroup !== GROUP_ALL && normalizedGroup !== EVENT_GROUP_ALL) {
        workspaces[normalizedGroup] = normalizeGroupWorkspace(workspace, normalizedGroup);
      }
    });
  }
  if (!Object.keys(workspaces).length) {
    workspaces[DEFAULT_GROUP] = normalizeGroupWorkspace(defaultWorkspace, DEFAULT_GROUP, defaultWorkspace);
  }
  return workspaces;
}

function normalizeStringList(list) {
  return Array.isArray(list)
    ? [...new Set(list.map((item) => String(item || "").trim()).filter(Boolean))]
    : [];
}

function matchDefKey(value, defs, fallback) {
  if (!value) {
    return fallback;
  }
  const normalized = String(value).trim().toLowerCase();
  const match = defs.find((item) => {
    const labels = Object.values(item.labels).map((label) => label.toLowerCase());
    return item.key.toLowerCase() === normalized || labels.includes(normalized);
  });
  return match?.key || fallback;
}

function normalizeGroupValue(value) {
  const normalized = String(value || "").trim().toLowerCase();
  if (!normalized) {
    return DEFAULT_GROUP;
  }
  const allValues = [
    EVENT_GROUP_ALL,
    GROUP_ALL,
    "все группы",
    "барлық топтар",
    "all groups",
  ];
  if (allValues.includes(normalized)) {
    return EVENT_GROUP_ALL;
  }
  return DEFAULT_GROUP;
}

async function loadState() {
  const storedSessionAccountId = getStoredSessionAccountId();

  if (storedSessionAccountId) {
    try {
      const response = await apiRequest("/api/state", {
        headers: getStateRequestHeaders(storedSessionAccountId),
      });
      const normalized = normalizeState(response.state);
      normalized.session.accountId = resolveSessionAccountId(normalized, storedSessionAccountId);
      return normalized;
    } catch (error) {
      saveSessionAccountId("");
    }
  }

  try {
    const response = await apiRequest("/api/bootstrap");
    return normalizeState(response.state);
  } catch (error) {
    return buildPublicState();
  }
}

function persist() {
  saveSessionAccountId(state.session.accountId || "");
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  saveStateToServer(state).catch((error) => {
    console.error(error);
    showToast("Не удалось сохранить данные на сервере");
  });
}

function getStoredSessionAccountId() {
  return localStorage.getItem(SESSION_ACCOUNT_STORAGE_KEY) || "";
}

function saveSessionAccountId(accountId) {
  if (accountId) {
    localStorage.setItem(SESSION_ACCOUNT_STORAGE_KEY, accountId);
  } else {
    localStorage.removeItem(SESSION_ACCOUNT_STORAGE_KEY);
  }
}

function getStateRequestHeaders(accountId = "") {
  return accountId ? { "X-Account-Id": accountId } : {};
}

function isDefaultAccountId(accountId) {
  return DEFAULT_ACCOUNTS.some((account) => account.id === accountId);
}

function resolveSessionAccountId(nextState, preferredAccountId = "") {
  if (!preferredAccountId) {
    return "";
  }

  return isDefaultAccountId(preferredAccountId) ||
    nextState.accounts?.some((account) => account.id === preferredAccountId)
    ? preferredAccountId
    : "";
}

async function apiRequest(pathname, options = {}) {
  const requestOptions = { ...options };
  const isFormData = typeof FormData !== "undefined" && requestOptions.body instanceof FormData;
  requestOptions.headers = {
    Accept: "application/json",
    ...(options.headers || {}),
  };

  if (requestOptions.body && typeof requestOptions.body !== "string" && !isFormData) {
    requestOptions.headers["Content-Type"] = "application/json";
    requestOptions.body = JSON.stringify(requestOptions.body);
  }

  const response = await fetch(`${API_BASE}${pathname}`, requestOptions);
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || `Request failed: ${response.status}`);
  }
  return payload;
}

async function saveStateToServer(nextState) {
  const actorId = nextState.session.accountId || getStoredSessionAccountId();
  const actor = nextState.accounts.find((account) => account.id === actorId);
  if (!actorId || !STATE_WRITE_ROLES.includes(actor?.role)) {
    return;
  }
  const statePayload = actor.role === "student"
    ? { messages: nextState.messages, chatClearRequests: nextState.chatClearRequests || [] }
    : {
        preferences: nextState.preferences,
        profile: nextState.profile,
        students: nextState.students,
        events: nextState.events,
        entries: nextState.entries,
        messages: nextState.messages,
        chatClearRequests: nextState.chatClearRequests || [],
        yearPlan: nextState.yearPlan,
        materials: nextState.materials,
        groupWorkspaces: nextState.groupWorkspaces,
        deletedMaterialIds: nextState.deletedMaterialIds,
        deletedMaterialFileHrefs: nextState.deletedMaterialFileHrefs,
      };

  await apiRequest("/api/state", {
    method: "PUT",
    headers: {
      "X-Account-Id": actorId,
    },
    body: {
      state: statePayload,
    },
  });
}

function updateStudentAutoSync() {
  if (studentSyncTimer) {
    clearInterval(studentSyncTimer);
    studentSyncTimer = null;
  }

  if (!currentAccount()) {
    return;
  }

  studentSyncTimer = window.setInterval(() => {
    if (document.hidden) {
      return;
    }
    refreshStateFromServer({ silent: true, render: false }).then((synced) => {
      if (!synced || !window.__scmAppReady) {
        return;
      }

      renderChatUnreadBadge();
      if (ui.activeView === "chat") {
        renderChat();
      } else if (ui.activeView === "yearplan") {
        renderYearPlan();
      } else if (ui.activeView === "events") {
        renderEvents();
      } else if (ui.activeView === "reports") {
        renderReports();
      }
    });
  }, STUDENT_SYNC_INTERVAL_MS);
}

async function refreshStateFromServer(options = {}) {
  if (stateSyncInFlight) {
    return false;
  }

  stateSyncInFlight = true;
  const {
    accountId = state.session.accountId || getStoredSessionAccountId(),
    render = true,
    silent = false,
  } = options;

  try {
    const response = await apiRequest("/api/state", {
      headers: getStateRequestHeaders(accountId),
    });
    const nextState = normalizeState(response.state);
    nextState.session.accountId = resolveSessionAccountId(nextState, accountId);
    const syncedAccount = nextState.accounts.find((account) => account.id === nextState.session.accountId) || null;
    if (syncedAccount && syncedAccount.isActive === false) {
      nextState.session.accountId = "";
      saveSessionAccountId("");
      resetAdminPanelState();
      if (!silent) {
        showToast(t("toast.accountInactive"));
      }
    }
    state = nextState;
    saveSessionAccountId(state.session.accountId || "");

    if (render && window.__scmAppReady) {
      applyPreferences();
      renderAll();
    }

    return true;
  } catch (error) {
    if (!silent) {
      console.error(error);
      showToast("Не удалось обновить данные с сервера");
    }
    return false;
  } finally {
    stateSyncInFlight = false;
  }
}

function applyPreferences() {
  document.body.dataset.theme = state.preferences.theme;
  elements.languageSelect.value = getLanguage();
}

function renderAll() {
  applySessionScope();
  updateStudentAutoSync();
  renderAuth();
  renderShell();
  renderJournal();
  renderStudents();
  renderEvents();
  renderStats();
  renderReports();
  renderCuratorMaterials();
  renderChat();
  renderAdmin();
  renderSettings();
  renderYearPlan();
  renderModals();
  initCustomSelects();
}

function renderAuth() {
  const account = currentAccount();
  elements.authBrandSub.textContent = t("auth.brand");
  elements.authLoginTitle.textContent = t("auth.title");
  elements.authLoginNote.textContent = t("auth.note");
  elements.authLoginHint.textContent = t("auth.clickProfile");
  elements.authSideHeading.textContent = t("auth.sideTitle");
  elements.authSideList.innerHTML = [
    t("auth.sideLine1"),
    t("auth.sideLine2"),
    t("auth.sideLine3"),
  ].map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  renderAuthAccounts();
  elements.authScreen.classList.toggle("hidden", Boolean(account));
}

function renderAuthAccounts() {
  const demoAccounts = state.accounts.filter((account) => isDefaultAccountId(account.id));
  elements.authAccountList.innerHTML = demoAccounts
    .map((account) => {
      const student = state.students.find((item) => item.id === account.linkedStudentId);
      const scope = account.role === "admin"
        ? t("auth.scopeAdmin")
        : account.role === "college_admin"
          ? t("auth.scopeCollegeAdmin")
          : account.role === "curator"
            ? DEFAULT_GROUP
            : student?.group || t("misc.notLinked");
      return `
        <button
          class="account-card role-${escapeHtml(account.role)}"
          type="button"
          data-auth-login="${escapeHtml(account.id)}"
        >
          <div class="account-role">${escapeHtml(enumLabel("role", account.role))}</div>
          <h3>${escapeHtml(account.name)}</h3>
          <div class="account-meta">
            <span>${escapeHtml(account.email)}</span>
            <span>${escapeHtml(scope)}</span>
          </div>
          <span class="account-enter">${escapeHtml(t("auth.enterProfile"))}</span>
        </button>
      `;
    })
    .join("");

  elements.authAccountList.querySelectorAll("[data-auth-login]").forEach((button) => {
    button.addEventListener("click", () => {
      loginWithAccount(button.dataset.authLogin);
    });
  });
}

async function loginWithAccount(accountId, options = {}) {
  let account = state.accounts.find((item) => item.id === accountId);
  if (!account) {
    await refreshStateFromServer({ accountId, render: false, silent: true });
    account = state.accounts.find((item) => item.id === accountId);
  }
  if (!account) {
    showToast(t("toast.noAccount"));
    return false;
  }
  if (account.isActive === false) {
    showToast(t("toast.accountInactive"));
    return false;
  }

  if (!options.skipServerLogin && isDefaultAccountId(accountId)) {
    try {
      await apiRequest("/api/auth/login", {
        method: "POST",
        body: { accountId },
      });
    } catch (error) {
      console.error(error);
      showToast("Не удалось выполнить вход через сервер");
      return false;
    }
  }

  await refreshStateFromServer({ accountId, render: false, silent: true });
  account = state.accounts.find((item) => item.id === accountId) || account;
  if (account.isActive === false) {
    showToast(t("toast.accountInactive"));
    return false;
  }

  state.session.accountId = account.id;
  saveSessionAccountId(account.id);
  ui.activeView = account.role === "admin" ? "admin" : "journal";
  ui.activeGroup = account.role === "curator"
    ? account.group || DEFAULT_GROUP
    : (account.role === "admin" || account.role === "college_admin")
      ? DEFAULT_GROUP
      : state.students.find((item) => item.id === account.linkedStudentId)?.group || account.group || DEFAULT_GROUP;

  if (account.role === "admin") {
    refreshAdminPanel({ silent: true });
  }

  resetAiGroupReportState();
  applySessionScope();
  renderAll();
  showToast(t("auth.loginSuccess"));
  return true;
}

async function logout() {
  apiRequest("/api/auth/logout", { method: "POST" }).catch(() => {});
  saveSessionAccountId("");
  resetAdminPanelState();
  resetAiGroupReportState();
  state = await loadState();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  applySessionScope();
  renderAll();
  showToast(t("auth.loggedOut"));
}

function currentAccount() {
  return state.accounts.find((account) => account.id === state.session.accountId) || null;
}

function isCurator() { return currentAccount()?.role === "curator"; }
function isAdmin()   { return currentAccount()?.role === "admin"; }
function isCuratorOrAdmin() { const r = currentAccount()?.role; return r === "curator" || r === "admin"; }
function isCollegeAdministration() { return currentAccount()?.role === "college_admin"; }
function canViewCuratorWorkspace() {
  const role = currentAccount()?.role;
  return role === "curator" || role === "admin" || role === "college_admin";
}
function canUseAiInsights() {
  const role = currentAccount()?.role;
  return role === "curator" || role === "college_admin";
}

function getLinkedStudent(account = currentAccount()) {
  if (!account?.linkedStudentId) {
    return null;
  }
  return state.students.find((student) => student.id === account.linkedStudentId) || null;
}

function resetAdminPanelState() {
  adminPanelState = {
    loaded: false,
    loading: false,
    stats: null,
    accounts: [],
  };
}

function accountSourceLabel(source) {
  return source === "demo"
    ? t("account.sourceDemo")
    : t("account.sourceRegistered");
}

function accountStatusLabel(isActive) {
  return isActive ? t("account.statusActive") : t("account.statusInactive");
}

async function refreshAdminPanel(options = {}) {
  if (!isAdmin() || adminPanelState.loading) {
    return false;
  }

  adminPanelState.loading = true;
  try {
    const accountId = state.session.accountId || getStoredSessionAccountId();
    const [statsResponse, accountsResponse] = await Promise.all([
      apiRequest("/api/admin/stats", {
        headers: { "X-Account-Id": accountId },
      }),
      apiRequest("/api/admin/accounts", {
        headers: { "X-Account-Id": accountId },
      }),
    ]);

    adminPanelState.stats = statsResponse.stats;
    adminPanelState.accounts = accountsResponse.accounts || [];
    adminPanelState.loaded = true;

    if (options.syncState) {
      await refreshStateFromServer({ accountId, render: false, silent: true });
    }

    if (ui.activeView === "admin" && window.__scmAppReady) {
      renderAdmin();
    }
    return true;
  } catch (error) {
    if (!options.silent) {
      console.error(error);
      showToast(error.message || "Не удалось загрузить admin-данные");
    }
    return false;
  } finally {
    adminPanelState.loading = false;
  }
}

window.addEventListener("focus", () => {
  if (window.__scmAppReady && currentAccount()?.role === "student") {
    refreshStateFromServer({ silent: true });
  }
});

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && window.__scmAppReady && currentAccount()?.role === "student") {
    refreshStateFromServer({ silent: true });
  }
});

function applySessionScope() {
  const account = currentAccount();
  if (!account) {
    ui.activeGroup = DEFAULT_GROUP;
    if (ui.activeView === "settings" || ui.activeView === "admin" || ui.activeView === "curatorMaterials") {
      ui.activeView = "journal";
    }
    return;
  }
  if (account.role === "student") {
    const student = getLinkedStudent(account);
    ui.activeGroup = student?.group || DEFAULT_GROUP;
    if (ui.activeView === "settings" || ui.activeView === "admin" || ui.activeView === "curatorMaterials") {
      ui.activeView = "journal";
    }
  } else if (account.role === "curator") {
    ui.activeGroup = account.group || DEFAULT_GROUP;
  } else if (account.role === "admin" && ui.activeView === "yearplan") {
    ui.activeView = "admin";
  } else if (account.role === "college_admin" && (ui.activeView === "settings" || ui.activeView === "admin" || ui.activeView === "chat")) {
    ui.activeView = "journal";
  } else if (!getAllGroups().includes(ui.activeGroup) && ui.activeGroup !== GROUP_ALL) {
    ui.activeGroup = DEFAULT_GROUP;
  }
}

function renderShell() {
  const account = currentAccount();
  const viewConfig = getViewConfig(ui.activeView);
  elements.sidebarCollegeName.textContent = state.profile.collegeName;
  elements.sidebarSubtitle.textContent = t("auth.brand");
  elements.navMainLabel.textContent = t("nav.main");
  elements.navJournalLabel.textContent = t("nav.journal");
  elements.navStudentsLabel.textContent = t("nav.students");
  elements.navEventsLabel.textContent = t("nav.events");
  elements.navChatLabel.textContent = t("nav.chat");
  elements.navAnalyticsLabel.textContent = t("nav.analytics");
  elements.navStatsLabel.textContent = t("nav.stats");
  elements.navReportsLabel.textContent = t("nav.reports");
  elements.navMaterialsLabel.textContent = t("nav.curatorMaterials");
  elements.navAdminLabel.textContent = t("nav.adminSection");
  elements.navAdminItemLabel.textContent = t("nav.adminItem");
  elements.navSettingsLabel.textContent = t("nav.settings");
  elements.navSettingsItemLabel.textContent = t("nav.settingsItem");
  elements.profileName.textContent = account?.name || state.profile.collegeName;
  elements.profileRole.textContent = account ? enumLabel("role", account.role) : t("misc.notLinked");
  elements.profileAvatar.textContent = getInitials(account?.name || state.profile.collegeName) || "SC";
  elements.logoutButton.textContent = t("button.logout");
  elements.topbarTitle.textContent = t(viewConfig.title);
  elements.topbarSubtitle.textContent = t(viewConfig.subtitle);
  elements.themeToggle.textContent = state.preferences.theme === "light" ? t("theme.dark") : t("theme.light");
  const readonlyBadge = document.getElementById("readonlyBadge");
  if (readonlyBadge) {
    readonlyBadge.textContent = t("misc.readOnly");
    readonlyBadge.classList.toggle("hidden", !isCollegeAdministration());
  }
  elements.navItems.forEach((item) => item.classList.toggle("active", item.dataset.view === ui.activeView));
  renderChatUnreadBadge();
  elements.chatNavItem?.classList.toggle("hidden", isCollegeAdministration());
  elements.adminNavItem.classList.toggle("hidden", !isAdmin());
  elements.navAdminLabel.classList.toggle("hidden", !isAdmin());
  elements.materialsNavItem.classList.toggle("hidden", !canViewCuratorWorkspace());
  elements.settingsNavItem.classList.toggle("hidden", !isCuratorOrAdmin());
  elements.navSettingsLabel.classList.toggle("hidden", !isCuratorOrAdmin());
  document.getElementById("yearplanNavItem")?.classList.toggle("hidden", isAdmin());
  renderGroupBadges();
  renderViewActions();
}

function getViewConfig(view) {
  return {
    journal: {
      title: "view.journal.title",
      subtitle: "view.journal.subtitle",
    },
    students: {
      title: "view.students.title",
      subtitle: "view.students.subtitle",
    },
    events: {
      title: "view.events.title",
      subtitle: "view.events.subtitle",
    },
    chat: {
      title: "view.chat.title",
      subtitle: "view.chat.subtitle",
    },
    stats: {
      title: "view.stats.title",
      subtitle: "view.stats.subtitle",
    },
    reports: {
      title: "view.reports.title",
      subtitle: "view.reports.subtitle",
    },
    curatorMaterials: {
      title: "view.curatorMaterials.title",
      subtitle: "view.curatorMaterials.subtitle",
    },
    admin: {
      title: "view.admin.title",
      subtitle: "view.admin.subtitle",
    },
    settings: {
      title: "view.settings.title",
      subtitle: "view.settings.subtitle",
    },
    yearplan: {
      title: "view.yearplan.title",
      subtitle: "view.yearplan.subtitle",
    },
  }[view];
}

function renderGroupBadges() {
  const account = currentAccount();
  if (!account) {
    elements.groupBadges.innerHTML = "";
    return;
  }
  const groups = getAvailableGroupsForAccount(account);
  const badges = [];
  if (account.role === "admin" || account.role === "college_admin") {
    badges.push({
      value: GROUP_ALL,
      label: t("group.all"),
    });
  }
  groups.forEach((group) => {
    badges.push({
      value: group,
      label: group,
    });
  });
  elements.groupBadges.innerHTML = badges
    .map((badge) => `
      <button
        class="group-badge ${badge.value === ui.activeGroup ? "active" : ""}"
        type="button"
        data-group="${escapeHtml(badge.value)}"
      >
        ${escapeHtml(badge.label)}
      </button>
    `)
    .join("");
}

function getAvailableGroupsForAccount(account) {
  if (account.role === "student") {
    const student = getLinkedStudent(account);
    return student?.group ? [student.group] : [];
  }
  if (account.role === "curator") {
    return account.group ? [account.group] : [];
  }
  return getAllGroups();
}

function handleGroupBadgeClick(event) {
  const button = event.target.closest("[data-group]");
  if (!button) {
    return;
  }
  ui.activeGroup = button.dataset.group;
  ui.pages.journal = 1;
  ui.pages.students = 1;
  ui.pages.events = 1;
  renderAll();
}

function renderViewActions() {
  const account = currentAccount();
  if (!account) {
    elements.primaryAction.classList.add("hidden");
    elements.secondaryAction.classList.add("hidden");
    return;
  }
  const primary = getPrimaryAction();
  const secondary = getSecondaryAction();
  renderActionButton(elements.primaryAction, primary);
  renderActionButton(elements.secondaryAction, secondary);
}

function renderActionButton(button, config) {
  if (!config) {
    button.classList.add("hidden");
    button.dataset.action = "";
    return;
  }
  button.classList.remove("hidden");
  button.dataset.action = config.key;
  button.textContent = t(config.label);
}

function getPrimaryAction() {
  if (ui.activeView === "journal") {
    return isCurator() ? { key: "add-entry", label: "action.addEntry" } : null;
  }
  if (ui.activeView === "students") {
    return isCurator() ? { key: "add-student", label: "action.addStudent" } : null;
  }
  if (ui.activeView === "events") {
    return isCurator() ? { key: "add-event", label: "action.addEvent" } : null;
  }
  if (ui.activeView === "stats") {
    return { key: "open-reports", label: "action.openReports" };
  }
  if (ui.activeView === "reports") {
    return { key: "download-report", label: "action.downloadTxt" };
  }
  if (ui.activeView === "admin" && isAdmin()) {
    return { key: "add-account", label: "action.addAccount" };
  }
  return null;
}

function getSecondaryAction() {
  if (ui.activeView === "journal") {
    return { key: "export-journal", label: "action.exportJournalCsv" };
  }
  if (ui.activeView === "students") {
    return { key: "export-students", label: "action.exportStudentsCsv" };
  }
  if (ui.activeView === "events") {
    return isCollegeAdministration() ? { key: "export-events", label: "action.exportEventsCsv" } : null;
  }
  if (ui.activeView === "stats") {
    return null;
  }
  if (ui.activeView === "reports") {
    return { key: "print-report", label: "action.print" };
  }
  if (ui.activeView === "admin" && isAdmin()) {
    return { key: "refresh-admin", label: "action.refreshAdmin" };
  }
  if (ui.activeView === "settings" && isCurator()) {
    return { key: "import-json", label: "button.importJson" };
  }
  return null;
}

function runPrimaryAction() {
  const action = elements.primaryAction.dataset.action;
  if (action === "add-entry") {
    openEntryModal();
  } else if (action === "add-student") {
    openStudentModal();
  } else if (action === "add-event") {
    openEventModal();
  } else if (action === "open-reports") {
    ui.activeView = "reports";
    renderAll();
  } else if (action === "download-report") {
    downloadReportTxt();
  } else if (action === "add-account") {
    openAdminAccountModal();
  }
}

function runSecondaryAction() {
  const action = elements.secondaryAction.dataset.action;
  if (action === "export-journal") {
    exportJournalCsv();
  } else if (action === "export-students") {
    exportStudentsCsv();
  } else if (action === "export-events") {
    exportEventsCsv();
  } else if (action === "print-report") {
    window.print();
  } else if (action === "refresh-admin") {
    refreshAdminPanel({ silent: false, syncState: true });
  } else if (action === "import-json") {
    elements.importFileInput.click();
  }
}

function renderJournal() {
  setViewVisibility();
  elements.journalFilterLabel.textContent = t("filter.label");
  elements.journalFilterAll.textContent = t("filter.all");
  elements.journalFilterAchievements.textContent = t("filter.achievements");
  elements.journalFilterViolations.textContent = t("filter.violations");
  elements.journalSearch.placeholder = t("search.journal");
  setJournalTableLabels();
  renderJournalStats();
  renderJournalFilterOptions();
  renderJournalTable();
}

function setViewVisibility() {
  elements.views.forEach((viewElement) => {
    viewElement.classList.toggle("active", viewElement.id === `view-${ui.activeView}`);
  });
}

function setJournalTableLabels() {
  document.getElementById("journalTableStudent").textContent = t("table.student");
  document.getElementById("journalTableType").textContent = t("table.type");
  document.getElementById("journalTableCategory").textContent = t("table.category");
  document.getElementById("journalTableDescription").textContent = t("table.description");
  document.getElementById("journalTablePoints").textContent = t("table.points");
  document.getElementById("journalTableDate").textContent = t("table.date");
  document.getElementById("journalTableEvent").textContent = t("table.event");
  elements.journalEmptyText.textContent = t("empty.journal");
}

function renderJournalStats() {
  const entries = getFilteredEntries();
  const achievements = entries.filter((entry) => entry.type === "achievement");
  const violations = entries.filter((entry) => entry.type === "violation");
  const balances = getScopeStudents().map((student) => getStudentBalance(student.id));
  const bestBalance = balances.length ? Math.max(...balances) : 0;
  elements.journalStats.innerHTML = [
    statCard(t("misc.recordsInScope"), entries.length, ui.activeGroup === GROUP_ALL ? t("group.all") : displayGroup(ui.activeGroup), "blue"),
    statCard(t("filter.achievements"), achievements.length, `${entries.length ? Math.round((achievements.length / entries.length) * 100) : 0}%`, "green"),
    statCard(t("filter.violations"), violations.length, `${entries.length ? Math.round((violations.length / entries.length) * 100) : 0}%`, "red"),
    statCard(t("misc.balanceLeader"), bestBalance, t("misc.balanceLeader"), "yellow"),
  ].join("");
}

function statCard(label, value, sub, tone) {
  return `
    <div class="stat-card ${tone} animate-in">
      <div class="stat-label">${escapeHtml(label)}</div>
      <div class="stat-value">${escapeHtml(value)}</div>
      <div class="stat-sub">${escapeHtml(sub)}</div>
    </div>
  `;
}

function renderJournalFilterOptions() {
  const categories = ui.filters.journalType === "violation"
    ? ENTRY_CATEGORY_DEFS.violation
    : ui.filters.journalType === "achievement"
      ? ENTRY_CATEGORY_DEFS.achievement
      : ENTRY_CATEGORY_LIST;
  if (!categories.some((item) => item.key === ui.filters.journalCategory)) {
    ui.filters.journalCategory = "all";
  }
  elements.journalCategoryFilter.innerHTML = [
    `<option value="all">${escapeHtml(t("filter.allCategories"))}</option>`,
    ...categories.map((category) => `
      <option value="${escapeHtml(category.key)}" ${ui.filters.journalCategory === category.key ? "selected" : ""}>
        ${escapeHtml(category.labels[getLanguage()])}
      </option>
    `),
  ].join("");
  updateJournalTypeButtons();
}

function updateJournalTypeButtons() {
  const mapping = {
    all: "active-all",
    achievement: "active-ach",
    violation: "active-viol",
  };
  [elements.journalFilterAll, elements.journalFilterAchievements, elements.journalFilterViolations].forEach((button) => {
    button.className = "ftab";
    if (button.dataset.journalType === ui.filters.journalType) {
      button.classList.add(mapping[ui.filters.journalType]);
    }
  });
}

function renderJournalTable() {
  const filtered = getFilteredEntries();
  ui.pages.journal = clampPage(ui.pages.journal, filtered.length, JOURNAL_PAGE_SIZE);
  const paginated = paginate(filtered, ui.pages.journal, JOURNAL_PAGE_SIZE);
  elements.journalTableBody.innerHTML = paginated
    .map((entry) => {
      const student = state.students.find((item) => item.id === entry.studentId);
      const eventItem = state.events.find((item) => item.id === entry.eventId);
      const typeBadgeClass = entry.type === "achievement" ? "badge-ach" : "badge-viol";
      const pointsClass = entry.points > 0 ? "pos" : entry.points < 0 ? "neg" : "zero";
      return `
        <tr>
          <td>
            <div class="student-name">${escapeHtml(student?.name || t("misc.notLinked"))}</div>
            <div class="student-group">${escapeHtml(student?.group || "")}</div>
          </td>
          <td>
            <span class="type-badge ${typeBadgeClass}">
              ${escapeHtml(ENTRY_TYPE_DEFS[entry.type].icon)} ${escapeHtml(enumLabel("entryType", entry.type))}
            </span>
          </td>
          <td>${escapeHtml(enumLabel("entryCategory", entry.category))}</td>
          <td>
            <div>${escapeHtml(entry.description || t("misc.noDescription"))}</div>
            <div class="table-note">${escapeHtml(entry.measure || t("misc.noMeasure"))}</div>
          </td>
          <td><span class="points ${pointsClass}">${escapeHtml(formatPoints(entry.points))}</span></td>
          <td>${escapeHtml(formatDate(entry.date))}</td>
          <td>${escapeHtml(eventItem?.title || t("misc.noEvent"))}</td>
          <td class="table-actions-cell">
            ${isCurator() ? `
              <div class="action-group">
                <button class="action-btn" type="button" data-action="edit-entry" data-id="${escapeHtml(entry.id)}">✏️</button>
                <button class="action-btn del" type="button" data-action="delete-entry" data-id="${escapeHtml(entry.id)}">🗑</button>
              </div>
            ` : ""}
          </td>
        </tr>
      `;
    })
    .join("");
  elements.journalEmptyState.classList.toggle("hidden", Boolean(paginated.length));
  renderPagination(elements.journalPageInfo, elements.journalPageBtns, filtered.length, ui.pages.journal, JOURNAL_PAGE_SIZE, "journal");
}

function renderStudents() {
  elements.studentsHeading.textContent = t("heading.students");
  elements.studentsHeadingText.textContent = t("heading.studentsText");
  elements.studentSearch.placeholder = t("search.students");
  document.getElementById("studentTableStudent").textContent = t("table.student");
  document.getElementById("studentTableGroup").textContent = t("table.group");
  document.getElementById("studentTableCurator").textContent = t("table.curator");
  document.getElementById("studentTableContacts").textContent = t("table.contacts");
  document.getElementById("studentTableStatus").textContent = t("table.status");
  document.getElementById("studentTableRisk").textContent = t("table.risk");
  document.getElementById("studentTableSocial").textContent = t("table.social");
  elements.studentEmptyText.textContent = t("empty.students");
  renderStudentFilterOptions();
  renderStudentStats();
  renderStudentTable();
}

function renderStudentFilterOptions() {
  elements.studentStatusFilter.innerHTML = [
    `<option value="all">${escapeHtml(t("filter.allStatuses"))}</option>`,
    ...STUDENT_STATUS_DEFS.map((item) => `
      <option value="${escapeHtml(item.key)}" ${ui.filters.studentStatus === item.key ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `),
  ].join("");
  elements.studentRiskFilter.innerHTML = [
    `<option value="all">${escapeHtml(t("filter.allRisks"))}</option>`,
    ...RISK_DEFS.map((item) => `
      <option value="${escapeHtml(item.key)}" ${ui.filters.studentRisk === item.key ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `),
  ].join("");
  elements.studentAccountingFilter.innerHTML = renderFilterOptions(t("filter.allAccounting"), ACCOUNTING_STATUS_DEFS, ui.filters.studentAccounting);
  elements.studentRemarkFilter.innerHTML = renderFilterOptions(t("filter.allRemarks"), REMARK_STATUS_DEFS, ui.filters.studentRemark);
  elements.studentHealthFilter.innerHTML = renderFilterOptions(t("filter.allHealth"), HEALTH_STATUS_DEFS, ui.filters.studentHealth);
  elements.studentRegistrationFilter.innerHTML = renderFilterOptions(t("filter.allRegistration"), REGISTRATION_TYPE_DEFS, ui.filters.studentRegistration);
  elements.studentOrphanFilter.innerHTML = renderFilterOptions(
    t("filter.allOrphans"),
    ORPHAN_STATUS_DEFS.filter((item) => item.key !== "none"),
    ui.filters.studentOrphan,
  );
}

function renderFilterOptions(allLabel, defs, selected) {
  return [
    `<option value="all">${escapeHtml(allLabel)}</option>`,
    ...defs.map((item) => `
      <option value="${escapeHtml(item.key)}" ${selected === item.key ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `),
  ].join("");
}

function renderStudentStats() {
  const students = getStudentsWithRiskData(getFilteredStudents());
  const accounting = students.filter((student) => student.accountingStatus !== "none").length;
  const remarks = students.filter((student) => getRemarkStatus(student) === "has").length;
  const highAttention = students.filter((student) => student.riskAssessment.level === "high").length;
  elements.studentStats.innerHTML = [
    statCard(t("misc.studentsInScope"), students.length, displayGroup(ui.activeGroup), "blue"),
    statCard(t("label.studentAccountingStatus"), accounting, enumLabel("accountingStatus", "college"), "yellow"),
    statCard(t("misc.hasRemarks"), remarks, "2025-2026", "red"),
    statCard(t("misc.highRisk"), highAttention, enumLabel("risk", "high"), "red"),
  ].join("");
}

function renderStudentFileAction(student) {
  const label = student.personalFileUrl ? t("action.viewPersonalFile") : t("action.noPersonalFile");
  if (!student.personalFileUrl) {
    return `<span class="action-btn file disabled" title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}">📄</span>`;
  }
  return `
    <a
      class="action-btn file"
      href="${escapeHtml(student.personalFileUrl)}"
      target="_blank"
      rel="noopener"
      title="${escapeHtml(label)}"
      aria-label="${escapeHtml(label)}"
    >📄</a>
  `;
}

function renderStudentTable() {
  const filtered = getStudentsWithRiskData(getFilteredStudents());
  ui.pages.students = clampPage(ui.pages.students, filtered.length, STUDENT_PAGE_SIZE);
  const paginated = paginate(filtered, ui.pages.students, STUDENT_PAGE_SIZE);
  elements.studentTableBody.innerHTML = paginated
    .map((student) => {
      const socialSummary = renderStudentSocialSummary(student);
      return `
        <tr>
          <td>
            <div class="student-name">${escapeHtml(student.name)}</div>
            <div class="student-group">${escapeHtml(student.fileNumber || t("misc.fileLabel"))}</div>
            <div class="student-meta-row">
              <span>${escapeHtml(student.group)}</span>
              <span>${escapeHtml(student.curator)}</span>
            </div>
          </td>
          <td>${escapeHtml(student.group)}</td>
          <td>${escapeHtml(student.curator)}</td>
          <td>
            <div>${escapeHtml(student.phone || t("misc.noContacts"))}</div>
            <div class="table-note">${escapeHtml(student.email || student.parentContact || "")}</div>
          </td>
          <td><span class="pill pill-info">${escapeHtml(enumLabel("studentStatus", student.status))}</span></td>
          <td>
            <span class="risk-badge ${riskClass(student.riskAssessment.level)}">${escapeHtml(enumLabel("risk", student.riskAssessment.level))}</span>
            <div class="table-note risk-note">${escapeHtml(formatRiskReasons(student.riskAssessment.reasons, 1))}</div>
          </td>
          <td class="student-social-cell">
            ${socialSummary ? `<div class="mini-chip-list">${socialSummary}</div>` : `<div class="table-note">${escapeHtml(t("misc.noSpecialMarks"))}</div>`}
            ${student.remarks2526 ? `<div class="table-note social-note">${escapeHtml(student.remarks2526)}</div>` : ""}
          </td>
          <td class="table-actions-cell">
            <div class="action-group">
              ${renderStudentFileAction(student)}
              ${canUseAiInsights() ? `
                <button class="action-btn ai" type="button" data-action="ai-student" data-id="${escapeHtml(student.id)}" title="${escapeHtml(t("action.aiStudent"))}">AI</button>
              ` : ""}
              ${isCurator() ? `
                <button class="action-btn" type="button" data-action="edit-student" data-id="${escapeHtml(student.id)}">✏️</button>
                <button class="action-btn del" type="button" data-action="delete-student" data-id="${escapeHtml(student.id)}">🗑</button>
              ` : ""}
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
  elements.studentEmptyState.classList.toggle("hidden", Boolean(paginated.length));
  renderPagination(elements.studentPageInfo, elements.studentPageBtns, filtered.length, ui.pages.students, STUDENT_PAGE_SIZE, "students");
}

function renderEvents() {
  elements.eventsHeading.textContent = t("heading.events");
  elements.eventsHeadingText.textContent = t("heading.eventsText");
  elements.eventSearch.placeholder = t("search.events");
  elements.eventEmptyText.textContent = t("empty.events");
  renderEventFilterOptions();
  renderEventStats();
  renderEventCards();
}

function renderEventFilterOptions() {
  elements.eventStatusFilter.innerHTML = [
    `<option value="all">${escapeHtml(t("filter.allStatuses"))}</option>`,
    ...EVENT_STATUS_DEFS.map((item) => `
      <option value="${escapeHtml(item.key)}" ${ui.filters.eventStatus === item.key ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `),
  ].join("");
  elements.eventCategoryFilter.innerHTML = [
    `<option value="all">${escapeHtml(t("filter.allCategories"))}</option>`,
    ...EVENT_CATEGORY_DEFS.map((item) => `
      <option value="${escapeHtml(item.key)}" ${ui.filters.eventCategory === item.key ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `),
  ].join("");
}

function renderEventStats() {
  const events = getFilteredEvents();
  const planned = events.filter((eventItem) => eventItem.status === "planned").length;
  const completed = events.filter((eventItem) => eventItem.status === "completed").length;
  const participants = events.reduce((sum, eventItem) => sum + eventItem.participants, 0);
  elements.eventStats.innerHTML = [
    statCard(t("misc.events"), events.length, displayGroup(ui.activeGroup), "blue"),
    statCard(t("table.status"), planned, enumLabel("eventStatus", "planned"), "yellow"),
    statCard(t("misc.completedEvents"), completed, enumLabel("eventStatus", "completed"), "green"),
    statCard(t("misc.participants"), participants, t("misc.participants"), "blue"),
  ].join("");
}

function renderEventCards() {
  const filtered = getFilteredEvents();
  ui.pages.events = clampPage(ui.pages.events, filtered.length, EVENT_PAGE_SIZE);
  const paginated = paginate(filtered, ui.pages.events, EVENT_PAGE_SIZE);
  elements.eventGrid.innerHTML = paginated
    .map((eventItem) => `
      <article class="event-card">
        <div class="event-meta">
          <span class="pill pill-info">${escapeHtml(enumLabel("eventCategory", eventItem.category))}</span>
          <span class="pill ${eventItem.status === "completed" ? "pill-active" : eventItem.status === "planned" ? "pill-info" : "pill-warn"}">
            ${escapeHtml(enumLabel("eventStatus", eventItem.status))}
          </span>
        </div>
        <h3>${escapeHtml(eventItem.title)}</h3>
        <div class="event-meta">
          <span class="metric-chip">${escapeHtml(displayGroup(eventItem.group))}</span>
          <span class="metric-chip">${escapeHtml(formatDate(eventItem.date))}</span>
        </div>
        <p class="event-desc">${escapeHtml(eventItem.description || t("misc.noDescription"))}</p>
        <div class="event-footer">
          <div class="event-meta">
            <span class="metric-chip">${escapeHtml(eventItem.owner)}</span>
            <span class="metric-chip">${escapeHtml(`${eventItem.participants} ${t("misc.participants").toLowerCase()}`)}</span>
          </div>
          ${isCurator() ? `
            <div class="action-group">
              <button class="action-btn" type="button" data-action="edit-event" data-id="${escapeHtml(eventItem.id)}">✏️</button>
              <button class="action-btn" type="button" data-action="entry-from-event" data-id="${escapeHtml(eventItem.id)}">➕</button>
              <button class="action-btn del" type="button" data-action="delete-event" data-id="${escapeHtml(eventItem.id)}">🗑</button>
            </div>
          ` : ""}
        </div>
      </article>
    `)
    .join("");
  elements.eventEmptyState.classList.toggle("hidden", Boolean(paginated.length));
  renderPagination(elements.eventPageInfo, elements.eventPageBtns, filtered.length, ui.pages.events, EVENT_PAGE_SIZE, "events");
}

function renderStats() {
  elements.groupBalanceHeading.textContent = t("heading.groupBalance");
  elements.groupBalanceText.textContent = t("heading.groupBalanceText");
  elements.categoriesHeading.textContent = t("heading.categories");
  elements.categoriesText.textContent = t("heading.categoriesText");
  elements.curatorsHeading.textContent = t("heading.curators");
  elements.curatorsText.textContent = t("heading.curatorsText");
  elements.monthsHeading.textContent = t("heading.months");
  elements.monthsText.textContent = t("heading.monthsText");
  elements.topStudentsHeading.textContent = t("heading.topStudents");
  elements.topStudentsText.textContent = t("heading.topStudentsText");
  elements.riskOverviewHeading.textContent = t("heading.riskOverview");
  elements.riskOverviewText.textContent = t("heading.riskOverviewText");
  elements.attentionHeading.textContent = t("heading.attention");
  elements.attentionText.textContent = t("heading.attentionText");

  const students = getScopeStudents();
  const entries = getScopeEntries();
  const scopedRisk = getStudentsWithRiskData(students);
  const balance = entries.reduce((sum, entry) => sum + entry.points, 0);
  const highRisk = scopedRisk.filter((student) => student.riskAssessment.level === "high").length;
  const completed = getScopeEvents().filter((eventItem) => eventItem.status === "completed").length;

  elements.analyticsStats.innerHTML = [
    statCard(t("misc.studentsInScope"), students.length, displayGroup(ui.activeGroup), "blue"),
    statCard(t("misc.recordsInScope"), entries.length, t("misc.recordsInScope"), "green"),
    statCard(t("table.balance"), balance, t("table.balance"), balance >= 0 ? "yellow" : "red"),
    statCard(t("misc.completedEvents"), completed, `${t("misc.highRisk")}: ${highRisk}`, "blue"),
  ].join("");

  renderBarChart(elements.groupChart, getGroupBalanceSeries(), true);
  renderBarChart(elements.categoryChart, getCategorySeries(), false);
  renderBarChart(elements.curatorChart, getCuratorSeries(), false);
  renderBarChart(elements.monthChart, getMonthlySeries(), false);
  renderTopStudents();
  renderRiskOverview(scopedRisk);
  renderAttentionStudents();
}

function renderBarChart(element, series, signed) {
  if (!series.length) {
    element.innerHTML = `<div class="empty-state"><p>${escapeHtml(t("empty.chart"))}</p></div>`;
    return;
  }
  const max = Math.max(...series.map((item) => Math.abs(item.value)), 1);
  element.innerHTML = series
    .map((item) => `
      <div class="bar-row">
        <div class="bar-row-head">
          <span>${escapeHtml(item.label)}</span>
          <strong>${escapeHtml(item.value)}</strong>
        </div>
        <div class="bar-track">
          <div
            class="bar-fill ${signed && item.value < 0 ? "negative" : item.variant || ""}"
            style="width:${Math.max(8, (Math.abs(item.value) / max) * 100)}%"
          ></div>
        </div>
      </div>
    `)
    .join("");
}

function renderTopStudents() {
  const ranked = getStudentsWithRiskData(getScopeStudents())
    .map((student) => ({
      ...student,
      records: student.riskAssessment.records,
    }))
    .sort((left, right) => right.balance - left.balance || right.records - left.records)
    .slice(0, 5);

  if (!ranked.length) {
    elements.topStudentsList.innerHTML = `<div class="empty-state"><p>${escapeHtml(t("empty.top"))}</p></div>`;
    return;
  }

  elements.topStudentsList.innerHTML = ranked
    .map((student) => `
      <div class="ranking-row">
        <div>
          <strong>${escapeHtml(student.name)}</strong>
          <div class="muted-text">${escapeHtml(student.group)}</div>
        </div>
        <div>
          <strong>${escapeHtml(formatPoints(student.balance))}</strong>
          <div class="muted-text">${escapeHtml(`${student.records} ${t("misc.recordsInScope").toLowerCase()}`)}</div>
        </div>
      </div>
    `)
    .join("");
}

function renderRiskOverview(scopedRisk = getStudentsWithRiskData(getScopeStudents())) {
  const summary = [
    {
      label: t("risk.signal.high"),
      value: scopedRisk.filter((student) => student.riskAssessment.level === "high").length,
      note: t("heading.attentionText"),
    },
    {
      label: t("risk.signal.medium"),
      value: scopedRisk.filter((student) => student.riskAssessment.level === "medium").length,
      note: t("heading.riskOverviewText"),
    },
    {
      label: t("risk.signal.noContacts"),
      value: scopedRisk.filter((student) => student.riskAssessment.flags.missingContacts).length,
      note: t("risk.reason.noContacts"),
    },
    {
      label: t("risk.signal.noPersonalFile"),
      value: scopedRisk.filter((student) => student.riskAssessment.flags.missingPersonalFile).length,
      note: t("risk.reason.noPersonalFile"),
    },
    {
      label: t("risk.signal.negativeBalance"),
      value: scopedRisk.filter((student) => student.riskAssessment.flags.negativeBalance).length,
      note: t("risk.reason.balanceNegative"),
    },
  ].filter((item) => item.value > 0);

  if (!summary.length) {
    elements.riskOverviewList.innerHTML = `<div class="empty-state"><p>${escapeHtml(t("misc.noRiskSignals"))}</p></div>`;
    return;
  }

  elements.riskOverviewList.innerHTML = summary
    .map((item) => `
      <div class="summary-row">
        <strong>${escapeHtml(item.label)}</strong>
        <span class="risk-meta">${escapeHtml(String(item.value))}</span>
        <span class="muted-text">${escapeHtml(item.note)}</span>
      </div>
    `)
    .join("");
}

function renderAttentionStudents() {
  const focused = getStudentsWithRiskData(getScopeStudents())
    .filter((student) => student.status !== "active" || student.riskAssessment.level !== "low" || student.balance < 0)
    .sort((left, right) => right.riskAssessment.score - left.riskAssessment.score || left.balance - right.balance)
    .slice(0, 6);

  if (!focused.length) {
    elements.attentionStudentsList.innerHTML = `<div class="empty-state"><p>${escapeHtml(t("empty.focus"))}</p></div>`;
    return;
  }

  elements.attentionStudentsList.innerHTML = focused
    .map((student) => `
      <div class="summary-row">
        <strong>${escapeHtml(student.name)}</strong>
        <span>${escapeHtml(`${enumLabel("studentStatus", student.status)} · ${enumLabel("risk", student.risk)}`)}</span>
        <span class="muted-text">${escapeHtml(student.note || t("misc.noMeasure"))}</span>
      </div>
    `)
    .join("");
}

function renderAttentionStudents() {
  const focused = getStudentsWithRiskData(getScopeStudents())
    .filter((student) => student.status !== "active" || student.riskAssessment.level !== "low" || student.balance < 0)
    .sort((left, right) => right.riskAssessment.score - left.riskAssessment.score || left.balance - right.balance)
    .slice(0, 6);

  if (!focused.length) {
    elements.attentionStudentsList.innerHTML = `<div class="empty-state"><p>${escapeHtml(t("empty.focus"))}</p></div>`;
    return;
  }

  elements.attentionStudentsList.innerHTML = focused
    .map((student) => `
      <div class="summary-row">
        <strong>${escapeHtml(student.name)}</strong>
        <span class="risk-meta">${escapeHtml(`${enumLabel("studentStatus", student.status)} · ${enumLabel("risk", student.riskAssessment.level)}`)}</span>
        <span class="risk-score">${escapeHtml(`${t("misc.riskScore")}: ${student.riskAssessment.score}`)}</span>
        <span class="muted-text">${escapeHtml(formatRiskReasons(student.riskAssessment.reasons, 3))}</span>
      </div>
    `)
    .join("");
}

function renderReports() {
  elements.reportHeading.textContent = t("heading.report");
  elements.reportGeneratedAt.textContent = t("heading.reportGenerated");
  const canUseAiReport = canUseAiInsights();
  const aiReportCard = elements.reportAiBody?.closest(".report-card");
  const hasCurrentAiReport = aiGroupReportState.analysis && aiGroupReportState.scopeKey === getCurrentReportScopeKey();
  elements.generateAiReportInline.textContent = t(hasCurrentAiReport ? "action.refreshAiReport" : "action.generateAiReport");
  elements.generateAiReportInline.classList.toggle("hidden", !canUseAiReport);
  elements.generateAiReportInline.disabled = !canUseAiReport || aiGroupReportState.loading;
  aiReportCard?.classList.toggle("hidden", !canUseAiReport);
  elements.printReportInline.textContent = t("action.print");
  elements.downloadReportInline.textContent = t("action.downloadTxt");
  elements.reportHighlightsHeading.textContent = t("heading.reportHighlights");
  elements.reportFocusHeading.textContent = t("heading.reportFocus");
  elements.reportEventsHeading.textContent = t("heading.reportEvents");
  elements.reportTextHeading.textContent = t("heading.reportText");
  elements.reportAiHeading.textContent = t("heading.reportAi");

  const students = getScopeStudents();
  const entries = getScopeEntries();
  const events = getScopeEvents();
  const balance = entries.reduce((sum, entry) => sum + entry.points, 0);
  const highRisk = students.filter((student) => student.risk === "high").length;

  elements.reportMetrics.innerHTML = [
    statCard(t("misc.studentsInScope"), students.length, displayGroup(ui.activeGroup), "blue"),
    statCard(t("misc.recordsInScope"), entries.length, t("misc.recordsInScope"), "green"),
    statCard(t("table.balance"), balance, t("table.balance"), balance >= 0 ? "yellow" : "red"),
    statCard(t("misc.highRisk"), highRisk, t("misc.highRisk"), "red"),
  ].join("");

  const highlights = [
    `${t("filter.achievements")}: ${entries.filter((entry) => entry.type === "achievement").length}`,
    `${t("filter.violations")}: ${entries.filter((entry) => entry.type === "violation").length}`,
    `${t("misc.completedEvents")}: ${events.filter((eventItem) => eventItem.status === "completed").length}`,
    `${t("misc.balanceLeader")}: ${Math.max(...students.map((student) => getStudentBalance(student.id)), 0)}`,
  ];

  elements.reportHighlights.innerHTML = highlights
    .map((item) => `<div class="summary-row"><strong>${escapeHtml(item)}</strong></div>`)
    .join("");

  const focusItems = getScopeStudents()
    .filter((student) => student.status !== "active" || student.risk === "high")
    .slice(0, 5);

  elements.reportFocusList.innerHTML = focusItems.length
    ? focusItems
        .map((student) => `
          <div class="summary-row">
            <strong>${escapeHtml(student.name)}</strong>
            <span>${escapeHtml(`${enumLabel("studentStatus", student.status)} · ${enumLabel("risk", student.risk)}`)}</span>
          </div>
        `)
        .join("")
    : `<div class="summary-row"><strong>${escapeHtml(t("report.noFocus"))}</strong></div>`;

  const eventItems = getScopeEvents()
    .slice()
    .sort((left, right) => parseDateInput(left.date) - parseDateInput(right.date))
    .slice(0, 5);

  elements.reportEventList.innerHTML = eventItems.length
    ? eventItems
        .map((eventItem) => `
          <div class="summary-row">
            <strong>${escapeHtml(eventItem.title)}</strong>
            <span>${escapeHtml(`${formatDate(eventItem.date)} · ${enumLabel("eventStatus", eventItem.status)}`)}</span>
          </div>
        `)
        .join("")
    : `<div class="summary-row"><strong>${escapeHtml(t("report.noEvents"))}</strong></div>`;

  elements.reportTextPreview.textContent = buildReportText();
  if (canUseAiReport) {
    renderAiGroupReportCard();
  }
}

function buildReportText() {
  const students = getScopeStudents();
  const entries = getScopeEntries();
  const events = getScopeEvents();
  const balance = entries.reduce((sum, entry) => sum + entry.points, 0);
  const lines = [
    state.profile.collegeName,
    t("heading.report"),
    state.profile.semester,
    "",
    t("report.scope", { group: displayGroup(ui.activeGroup) }),
    t("report.generated", { date: formatDate(today()) }),
    "",
    t("report.metrics"),
    `- ${t("misc.studentsInScope")}: ${students.length}`,
    `- ${t("misc.recordsInScope")}: ${entries.length}`,
    `- ${t("filter.achievements")}: ${entries.filter((entry) => entry.type === "achievement").length}`,
    `- ${t("filter.violations")}: ${entries.filter((entry) => entry.type === "violation").length}`,
    `- ${t("table.balance")}: ${balance}`,
    "",
    t("report.focus"),
  ];

  const focus = students
    .filter((student) => student.status !== "active" || student.risk === "high")
    .slice(0, 5);

  if (focus.length) {
    focus.forEach((student) => {
      const studentBalance = getStudentBalance(student.id);
      const conclusion = getBalanceConclusion(studentBalance);
      lines.push(`- ${student.name} (${student.group}) — ${enumLabel("studentStatus", student.status)}, ${enumLabel("risk", student.risk)}, ${t("table.balance").toLowerCase()}: ${studentBalance}, ${t("table.conclusion").toLowerCase()}: ${conclusion.label}`);
    });
  } else {
    lines.push(`- ${t("report.noFocus")}`);
  }

  lines.push("", t("report.events"));
  const sortedEvents = events.slice().sort((left, right) => parseDateInput(left.date) - parseDateInput(right.date)).slice(0, 5);
  if (sortedEvents.length) {
    sortedEvents.forEach((eventItem) => {
      lines.push(`- ${eventItem.title} — ${formatDate(eventItem.date)} — ${enumLabel("eventStatus", eventItem.status)}`);
    });
  } else {
    lines.push(`- ${t("report.noEvents")}`);
  }

  if (state.profile.reportNote) {
    lines.push("", state.profile.reportNote);
  }
  return lines.join("\n");
}

function renderReports() {
  elements.reportHeading.textContent = t("heading.report");
  elements.reportGeneratedAt.textContent = t("heading.reportGenerated");
  const canUseAiReport = canUseAiInsights();
  const aiReportCard = elements.reportAiBody?.closest(".report-card");
  const hasCurrentAiReport = aiGroupReportState.analysis && aiGroupReportState.scopeKey === getCurrentReportScopeKey();
  elements.generateAiReportInline.textContent = t(hasCurrentAiReport ? "action.refreshAiReport" : "action.generateAiReport");
  elements.generateAiReportInline.classList.toggle("hidden", !canUseAiReport);
  elements.generateAiReportInline.disabled = !canUseAiReport || aiGroupReportState.loading;
  aiReportCard?.classList.toggle("hidden", !canUseAiReport);
  elements.printReportInline.textContent = t("action.print");
  elements.downloadReportInline.textContent = t("action.downloadTxt");
  elements.reportHighlightsHeading.textContent = t("heading.reportHighlights");
  elements.reportFocusHeading.textContent = t("heading.reportFocus");
  elements.reportEventsHeading.textContent = t("heading.reportEvents");
  elements.reportTextHeading.textContent = t("heading.reportText");
  elements.reportAiHeading.textContent = t("heading.reportAi");

  const students = getScopeStudents();
  const scopedRisk = getStudentsWithRiskData(students);
  const entries = getScopeEntries();
  const events = getScopeEvents();
  const balance = entries.reduce((sum, entry) => sum + entry.points, 0);
  const highRisk = scopedRisk.filter((student) => student.riskAssessment.level === "high").length;

  elements.reportMetrics.innerHTML = [
    statCard(t("misc.studentsInScope"), students.length, displayGroup(ui.activeGroup), "blue"),
    statCard(t("misc.recordsInScope"), entries.length, t("misc.recordsInScope"), "green"),
    statCard(t("table.balance"), balance, t("table.balance"), balance >= 0 ? "yellow" : "red"),
    statCard(t("misc.highRisk"), highRisk, t("misc.highRisk"), "red"),
  ].join("");

  const highlights = [
    `${t("filter.achievements")}: ${entries.filter((entry) => entry.type === "achievement").length}`,
    `${t("filter.violations")}: ${entries.filter((entry) => entry.type === "violation").length}`,
    `${t("misc.completedEvents")}: ${events.filter((eventItem) => eventItem.status === "completed").length}`,
    `${t("risk.signal.medium")}: ${scopedRisk.filter((student) => student.riskAssessment.level === "medium").length}`,
    `${t("misc.balanceLeader")}: ${Math.max(...students.map((student) => getStudentBalance(student.id)), 0)}`,
  ];

  elements.reportHighlights.innerHTML = highlights
    .map((item) => `<div class="summary-row"><strong>${escapeHtml(item)}</strong></div>`)
    .join("");

  const focusItems = scopedRisk
    .filter((student) => student.status !== "active" || student.riskAssessment.level !== "low" || student.balance < 0)
    .sort((left, right) => right.riskAssessment.score - left.riskAssessment.score || left.balance - right.balance)
    .slice(0, 5);

  elements.reportFocusList.innerHTML = focusItems.length
    ? focusItems
        .map((student) => `
          <div class="summary-row">
            <strong>${escapeHtml(student.name)}</strong>
            <span class="risk-meta">${escapeHtml(`${enumLabel("studentStatus", student.status)} · ${enumLabel("risk", student.riskAssessment.level)}`)}</span>
            <span class="risk-score">${escapeHtml(`${t("misc.riskScore")}: ${student.riskAssessment.score}`)}</span>
            <span class="muted-text">${escapeHtml(formatRiskReasons(student.riskAssessment.reasons, 3))}</span>
          </div>
        `)
        .join("")
    : `<div class="summary-row"><strong>${escapeHtml(t("report.noFocus"))}</strong></div>`;

  const eventItems = getScopeEvents()
    .slice()
    .sort((left, right) => parseDateInput(left.date) - parseDateInput(right.date))
    .slice(0, 5);

  elements.reportEventList.innerHTML = eventItems.length
    ? eventItems
        .map((eventItem) => `
          <div class="summary-row">
            <strong>${escapeHtml(eventItem.title)}</strong>
            <span>${escapeHtml(`${formatDate(eventItem.date)} · ${enumLabel("eventStatus", eventItem.status)}`)}</span>
          </div>
        `)
        .join("")
    : `<div class="summary-row"><strong>${escapeHtml(t("report.noEvents"))}</strong></div>`;

  elements.reportTextPreview.textContent = buildReportText();
  if (canUseAiReport) {
    renderAiGroupReportCard();
  }
}

function buildReportText() {
  const students = getScopeStudents();
  const scopedRisk = getStudentsWithRiskData(students);
  const entries = getScopeEntries();
  const events = getScopeEvents();
  const balance = entries.reduce((sum, entry) => sum + entry.points, 0);
  const lines = [
    state.profile.collegeName,
    t("heading.report"),
    state.profile.semester,
    "",
    t("report.scope", { group: displayGroup(ui.activeGroup) }),
    t("report.generated", { date: formatDate(today()) }),
    "",
    t("report.metrics"),
    `- ${t("misc.studentsInScope")}: ${students.length}`,
    `- ${t("misc.recordsInScope")}: ${entries.length}`,
    `- ${t("filter.achievements")}: ${entries.filter((entry) => entry.type === "achievement").length}`,
    `- ${t("filter.violations")}: ${entries.filter((entry) => entry.type === "violation").length}`,
    `- ${t("table.balance")}: ${balance}`,
    `- ${t("risk.signal.high")}: ${scopedRisk.filter((student) => student.riskAssessment.level === "high").length}`,
    "",
    t("report.focus"),
  ];

  const focus = scopedRisk
    .filter((student) => student.status !== "active" || student.riskAssessment.level !== "low" || student.balance < 0)
    .sort((left, right) => right.riskAssessment.score - left.riskAssessment.score || left.balance - right.balance)
    .slice(0, 5);

  if (focus.length) {
    focus.forEach((student) => {
      const conclusion = getBalanceConclusion(student.balance);
      lines.push(`- ${student.name} (${student.group}) — ${enumLabel("studentStatus", student.status)}, ${enumLabel("risk", student.riskAssessment.level)}, ${t("misc.riskScore").toLowerCase()}: ${student.riskAssessment.score}, ${t("table.balance").toLowerCase()}: ${student.balance}, ${t("table.conclusion").toLowerCase()}: ${conclusion.label}; ${formatRiskReasons(student.riskAssessment.reasons, 3)}`);
    });
  } else {
    lines.push(`- ${t("report.noFocus")}`);
  }

  lines.push("", t("report.events"));
  const sortedEvents = events.slice().sort((left, right) => parseDateInput(left.date) - parseDateInput(right.date)).slice(0, 5);
  if (sortedEvents.length) {
    sortedEvents.forEach((eventItem) => {
      lines.push(`- ${eventItem.title} — ${formatDate(eventItem.date)} — ${enumLabel("eventStatus", eventItem.status)}`);
    });
  } else {
    lines.push(`- ${t("report.noEvents")}`);
  }

  if (state.profile.reportNote) {
    lines.push("", state.profile.reportNote);
  }
  return lines.join("\n");
}

function getChatChannelForAccount(account = currentAccount()) {
  if (account?.role === "admin") {
    return "admin";
  }
  if (account?.role === "curator") {
    return "curator";
  }
  return CHAT_CONTACTS[ui.chat.channel] ? ui.chat.channel : "curator";
}

function getMessageStudent(message) {
  return state.students.find((student) => student.id === message.studentId) || null;
}

function getVisibleChatMessages(account = currentAccount()) {
  if (!account) {
    return [];
  }
  const linkedStudent = getLinkedStudent(account);
  return (state.messages || []).filter((message) => {
    if (account.role === "student") {
      return Boolean(linkedStudent && message.studentId === linkedStudent.id && CHAT_CONTACTS[message.channel]);
    }
    if (account.role === "curator") {
      return message.channel === "curator";
    }
    if (account.role === "admin") {
      return message.channel === "admin";
    }
    return false;
  });
}

function getThreadUnreadCount(channel, studentId, account = currentAccount()) {
  if (!account) {
    return 0;
  }
  return getVisibleChatMessages(account).filter((message) =>
    message.channel === channel &&
    message.studentId === studentId &&
    message.fromAccountId !== account.id &&
    !(message.readBy || []).includes(account.id)
  ).length;
}

function getTotalUnreadChatCount(account = currentAccount()) {
  if (!account) {
    return 0;
  }
  return getVisibleChatMessages(account).filter((message) =>
    message.fromAccountId !== account.id && !(message.readBy || []).includes(account.id)
  ).length;
}

function getCuratorMaterialSections() {
  const merged = new Map();
  const account = currentAccount();
  const materialGroup = account?.role === "curator" ? account.group : ui.activeGroup;
  const workspace = state.groupWorkspaces?.[materialGroup];
  const workspaceMaterials = workspace?.materials || state.materials;
  const deletedSectionIds = new Set(normalizeStringList(workspace?.deletedMaterialIds || state.deletedMaterialIds));
  const deletedFileHrefs = new Set(normalizeStringList(workspace?.deletedMaterialFileHrefs || state.deletedMaterialFileHrefs));
  if (!materialGroup || materialGroup === DEFAULT_GROUP || materialGroup === GROUP_ALL) {
    CURATOR_MATERIALS.map(normalizeMaterialSection).forEach((material) => {
      if (deletedSectionIds.has(material.id)) {
        return;
      }
      merged.set(material.id, { ...material, files: [...material.files] });
    });
  }
  (Array.isArray(workspaceMaterials) ? workspaceMaterials : [])
    .map(normalizeMaterialSection)
    .forEach((material) => {
      if (deletedSectionIds.has(material.id)) {
        return;
      }
      const existing = merged.get(material.id);
      if (!existing) {
        merged.set(material.id, material);
        return;
      }
      const existingFileKeys = new Set(existing.files.map((file) => file.href));
      const uploadedFiles = material.files.filter((file) => !existingFileKeys.has(file.href));
      merged.set(material.id, {
        ...existing,
        subtitle: material.subtitle || existing.subtitle,
        description: material.description || existing.description,
        uploadedAt: material.uploadedAt || existing.uploadedAt,
        files: [...existing.files, ...uploadedFiles],
      });
    });
  return [...merged.values()]
    .map((material) => ({
      ...material,
      files: material.files.filter((file) => !deletedFileHrefs.has(file.href)),
    }));
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(file.name || "file"));
    reader.onload = () => resolve({
      name: file.name,
      type: file.type || "application/octet-stream",
      size: file.size,
      dataUrl: String(reader.result || ""),
    });
    reader.readAsDataURL(file);
  });
}

function buildMaterialUploadFormData(payload = {}) {
  const formData = new FormData();
  ["sectionId", "tone", "title", "subtitle", "description", "group"].forEach((key) => {
    if (payload[key]) {
      formData.append(key, payload[key]);
    }
  });
  (payload.files || []).forEach((file) => {
    formData.append("files", file, file.name || "file");
  });
  return formData;
}

function renderCuratorMaterials() {
  if (!elements.materialsGrid || !elements.materialsDetail) {
    return;
  }
  if (!canViewCuratorWorkspace()) {
    elements.materialsGrid.innerHTML = "";
    elements.materialsDetail.innerHTML = "";
    return;
  }

  const materials = getCuratorMaterialSections();

  elements.materialsKicker.textContent = t("materials.kicker");
  elements.materialsHeading.textContent = t("materials.heading");
  elements.materialsText.textContent = t("materials.text");
  elements.materialsCount.textContent = String(materials.length);
  elements.materialsCountLabel.textContent = t("materials.sections");
  elements.materialsUploadForm?.classList.toggle("hidden", !isCuratorOrAdmin());
  if (elements.materialsUploadForm) {
    elements.materialsUploadKicker.textContent = t("materials.uploadKicker");
    elements.materialsUploadHeading.textContent = t("materials.uploadHeading");
    elements.materialsUploadText.textContent = t("materials.uploadText");
    elements.materialsUploadTitleLabel.textContent = t("materials.uploadTitle");
    elements.materialsUploadSubtitleLabel.textContent = t("materials.uploadSubtitle");
    elements.materialsUploadDescriptionLabel.textContent = t("materials.uploadDescription");
    elements.materialsUploadFilesLabel.textContent = t("materials.uploadFiles");
    elements.materialsUploadButton.textContent = t("materials.uploadButton");
  }

  if (!materials.length) {
    elements.materialsGrid.innerHTML = "";
    elements.materialsDetail.innerHTML = "";
    return;
  }

  if (!materials.some((item) => item.id === ui.activeMaterialId)) {
    ui.activeMaterialId = materials[0]?.id || "";
  }
  const active = materials.find((item) => item.id === ui.activeMaterialId) || materials[0];

  elements.materialsGrid.innerHTML = materials.map((item, index) => `
    <button
      class="material-folder material-folder-${escapeHtml(item.tone)} ${item.id === active.id ? "active" : ""}"
      type="button"
      data-material-id="${escapeHtml(item.id)}"
    >
      <span class="material-folder-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="material-folder-body">
        <strong>${escapeHtml(item.title)}</strong>
        <small>${escapeHtml(item.subtitle)}</small>
      </span>
    </button>
  `).join("");

  elements.materialsDetail.innerHTML = `
    <div class="materials-detail-head">
      <span class="materials-detail-tag">${escapeHtml(active.files[0]?.type || "FILE")}</span>
      <div>
        <h3>${escapeHtml(active.title)}</h3>
        <p>${escapeHtml(active.description)}</p>
      </div>
      ${isCuratorOrAdmin() ? `
        <button
          class="btn btn-danger materials-delete-section"
          type="button"
          data-material-delete-section="${escapeHtml(active.id)}"
        >
          ${escapeHtml(t("materials.deleteSection"))}
        </button>
      ` : ""}
    </div>
    <div class="materials-file-list">
      <h4>${escapeHtml(t("materials.files"))}</h4>
      ${active.files.map((file) => `
        <div class="materials-file-row">
          <a class="materials-file-card" href="${escapeHtml(file.href)}" target="_blank" rel="noopener">
            <span class="materials-file-icon">${escapeHtml(file.type)}</span>
            <span>
              <strong>${escapeHtml(file.name)}</strong>
              <small>${escapeHtml(t("materials.download"))}</small>
            </span>
          </a>
          ${isCuratorOrAdmin() ? `
            <button
              class="btn btn-ghost materials-delete-file"
              type="button"
              data-material-delete-file="${escapeHtml(active.id)}"
              data-file-href="${escapeHtml(file.href)}"
            >
              ${escapeHtml(t("materials.deleteFile"))}
            </button>
          ` : ""}
        </div>
      `).join("")}
    </div>
    ${isCuratorOrAdmin() ? `
      <form class="materials-folder-upload" data-material-upload-id="${escapeHtml(active.id)}">
        <div class="materials-folder-upload-copy">
          <strong>${escapeHtml(t("materials.addFilesHeading"))}</strong>
          <small>${escapeHtml(t("materials.addFilesText"))}</small>
        </div>
        <input class="materials-folder-file-input" type="file" name="files" multiple required>
        <div class="materials-folder-upload-actions">
          <button class="btn btn-primary" type="submit">${escapeHtml(t("materials.addFilesButton"))}</button>
          <span class="yp-status" data-material-upload-status></span>
        </div>
      </form>
    ` : ""}
  `;
}

async function handleMaterialUploadSubmit(event) {
  event.preventDefault();
  if (!isCuratorOrAdmin()) {
    showToast(t("materials.uploadDenied"));
    return;
  }

  const title = elements.materialsUploadTitle?.value.trim() || "";
  const files = Array.from(elements.materialsUploadFiles?.files || []);

  if (!title || !files.length) {
    showToast(!files.length ? t("materials.uploadNeedFiles") : t("toast.required"));
    return;
  }

  const actorId = state.session.accountId || getStoredSessionAccountId();
  if (!actorId) {
    showToast(t("materials.uploadDenied"));
    return;
  }

  if (elements.materialsUploadButton) {
    elements.materialsUploadButton.disabled = true;
  }
  if (elements.materialsUploadStatus) {
    elements.materialsUploadStatus.textContent = t("materials.uploading");
  }

  try {
    const response = await apiRequest("/api/materials", {
      method: "POST",
      headers: {
        "X-Account-Id": actorId,
      },
      body: buildMaterialUploadFormData({
        group: ui.activeGroup === GROUP_ALL ? DEFAULT_GROUP : ui.activeGroup,
        title,
        subtitle: elements.materialsUploadSubtitle?.value.trim() || "",
        description: elements.materialsUploadDescription?.value.trim() || "",
        files,
      }),
    });

    const normalized = normalizeState(response.state);
    normalized.session.accountId = resolveSessionAccountId(normalized, actorId);
    state = normalized;
    saveSessionAccountId(state.session.accountId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    ui.activeMaterialId = response.material?.id || ui.activeMaterialId;
    elements.materialsUploadForm?.reset();
    if (elements.materialsUploadStatus) {
      elements.materialsUploadStatus.textContent = t("materials.uploadDone");
    }
    renderAll();
    showToast(t("materials.uploadDone"));
  } catch (error) {
    console.error(error);
    const message = error.message || t("toast.required");
    if (elements.materialsUploadStatus) {
      elements.materialsUploadStatus.textContent = message;
    }
    showToast(message);
  } finally {
    if (elements.materialsUploadButton) {
      elements.materialsUploadButton.disabled = false;
    }
    window.setTimeout(() => {
      if (elements.materialsUploadStatus) {
        elements.materialsUploadStatus.textContent = "";
      }
    }, 3000);
  }
}

function handleMaterialCardClick(event) {
  const button = event.target.closest("[data-material-id]");
  if (!button) {
    return;
  }
  ui.activeMaterialId = button.dataset.materialId;
  renderCuratorMaterials();
}

async function handleMaterialDeleteAction(event) {
  const sectionButton = event.target.closest("[data-material-delete-section]");
  const fileButton = event.target.closest("[data-material-delete-file]");
  if (!sectionButton && !fileButton) {
    return;
  }
  if (!isCuratorOrAdmin()) {
    showToast(t("materials.uploadDenied"));
    return;
  }

  if (sectionButton) {
    await deleteMaterialSection(sectionButton.dataset.materialDeleteSection, sectionButton);
    return;
  }

  await deleteMaterialFile(fileButton.dataset.materialDeleteFile, fileButton.dataset.fileHref, fileButton);
}

async function deleteMaterialSection(sectionId, button) {
  if (!sectionId || !confirm(t("materials.deleteSectionConfirm"))) {
    return;
  }
  const actorId = state.session.accountId || getStoredSessionAccountId();
  if (!actorId) {
    showToast(t("materials.uploadDenied"));
    return;
  }

  button.disabled = true;
  try {
    const response = await apiRequest(`/api/materials/${encodeURIComponent(sectionId)}?group=${encodeURIComponent(ui.activeGroup === GROUP_ALL ? DEFAULT_GROUP : ui.activeGroup)}`, {
      method: "DELETE",
      headers: {
        "X-Account-Id": actorId,
      },
    });
    applyMaterialMutationResponse(response, actorId);
    ui.activeMaterialId = getCuratorMaterialSections()[0]?.id || "";
    renderAll();
    showToast(t("materials.sectionDeleted"));
  } catch (error) {
    console.error(error);
    showToast(error.message || t("toast.required"));
  } finally {
    button.disabled = false;
  }
}

async function deleteMaterialFile(sectionId, fileHref, button) {
  if (!sectionId || !fileHref || !confirm(t("materials.deleteFileConfirm"))) {
    return;
  }
  const actorId = state.session.accountId || getStoredSessionAccountId();
  if (!actorId) {
    showToast(t("materials.uploadDenied"));
    return;
  }

  button.disabled = true;
  try {
    const response = await apiRequest(
      `/api/materials/${encodeURIComponent(sectionId)}/files?href=${encodeURIComponent(fileHref)}&group=${encodeURIComponent(ui.activeGroup === GROUP_ALL ? DEFAULT_GROUP : ui.activeGroup)}`,
      {
        method: "DELETE",
        headers: {
          "X-Account-Id": actorId,
        },
      },
    );
    applyMaterialMutationResponse(response, actorId);
    ui.activeMaterialId = sectionId;
    renderAll();
    showToast(t("materials.fileDeleted"));
  } catch (error) {
    console.error(error);
    showToast(error.message || t("toast.required"));
  } finally {
    button.disabled = false;
  }
}

function applyMaterialMutationResponse(response, actorId) {
  const normalized = normalizeState(response.state);
  normalized.session.accountId = resolveSessionAccountId(normalized, actorId);
  state = normalized;
  saveSessionAccountId(state.session.accountId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

async function handleMaterialFolderFilesSubmit(event) {
  const form = event.target.closest("[data-material-upload-id]");
  if (!form) {
    return;
  }
  event.preventDefault();
  if (!isCuratorOrAdmin()) {
    showToast(t("materials.uploadDenied"));
    return;
  }

  const materialId = form.dataset.materialUploadId || "";
  const material = getCuratorMaterialSections().find((item) => item.id === materialId);
  const fileInput = form.querySelector('input[type="file"]');
  const files = Array.from(fileInput?.files || []);
  const status = form.querySelector("[data-material-upload-status]");
  const button = form.querySelector('button[type="submit"]');

  if (!material || !files.length) {
    showToast(t("materials.uploadNeedFiles"));
    return;
  }

  const actorId = state.session.accountId || getStoredSessionAccountId();
  if (!actorId) {
    showToast(t("materials.uploadDenied"));
    return;
  }

  if (button) {
    button.disabled = true;
  }
  if (status) {
    status.textContent = t("materials.uploading");
  }

  try {
    const response = await apiRequest("/api/materials", {
      method: "POST",
      headers: {
        "X-Account-Id": actorId,
      },
      body: buildMaterialUploadFormData({
        group: ui.activeGroup === GROUP_ALL ? DEFAULT_GROUP : ui.activeGroup,
        sectionId: material.id,
        tone: material.tone,
        title: material.title,
        subtitle: material.subtitle,
        description: material.description,
        files,
      }),
    });

    const normalized = normalizeState(response.state);
    normalized.session.accountId = resolveSessionAccountId(normalized, actorId);
    state = normalized;
    saveSessionAccountId(state.session.accountId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    ui.activeMaterialId = material.id;
    form.reset();
    if (status) {
      status.textContent = t("materials.filesUploadDone");
    }
    renderAll();
    showToast(t("materials.filesUploadDone"));
  } catch (error) {
    console.error(error);
    const message = error.message || t("toast.required");
    if (status) {
      status.textContent = message;
    }
    showToast(message);
  } finally {
    if (button) {
      button.disabled = false;
    }
    window.setTimeout(() => {
      if (status) {
        status.textContent = "";
      }
    }, 3000);
  }
}

function renderChatUnreadBadge() {
  if (!elements.chatUnreadBadge) {
    return;
  }
  const unread = getTotalUnreadChatCount();
  elements.chatUnreadBadge.textContent = unread > 99 ? "99+" : String(unread);
  elements.chatUnreadBadge.classList.toggle("hidden", unread === 0);
}

function getChatThreads() {
  const account = currentAccount();
  if (!account) {
    return [];
  }

  if (account.role === "student") {
    const student = getLinkedStudent(account);
    if (!student) {
      return [];
    }
    return Object.entries(CHAT_CONTACTS).map(([channel, config]) => {
      const messages = getVisibleChatMessages(account).filter((message) => message.channel === channel);
      const lastMessage = messages.slice().sort((left, right) => String(right.createdAt).localeCompare(String(left.createdAt)))[0] || null;
      return {
        channel,
        student,
        title: t(config.studentLabelKey),
        meta: config.phone,
        unread: getThreadUnreadCount(channel, student.id, account),
        lastMessage,
      };
    });
  }

  const channel = getChatChannelForAccount(account);
  const sourceStudents = getScopeStudents().length ? getScopeStudents() : state.students;
  return sourceStudents
    .map((student) => {
      const messages = getVisibleChatMessages(account).filter((message) => message.channel === channel && message.studentId === student.id);
      const lastMessage = messages.slice().sort((left, right) => String(right.createdAt).localeCompare(String(left.createdAt)))[0] || null;
      return {
        channel,
        student,
        title: student.name,
        meta: `${student.group} · ${student.phone || t("misc.noContacts")}`,
        unread: getThreadUnreadCount(channel, student.id, account),
        lastMessage,
      };
    })
    .sort((left, right) =>
      right.unread - left.unread ||
      String(right.lastMessage?.createdAt || "").localeCompare(String(left.lastMessage?.createdAt || "")) ||
      left.title.localeCompare(right.title, "ru")
    );
}

function ensureActiveChatSelection() {
  const account = currentAccount();
  const threads = getChatThreads();
  if (!account || !threads.length) {
    ui.chat.studentId = "";
    return null;
  }

  if (account.role !== "student") {
    ui.chat.channel = getChatChannelForAccount(account);
  }

  const existing = threads.find((thread) =>
    thread.channel === ui.chat.channel && thread.student.id === ui.chat.studentId
  );
  if (existing) {
    return existing;
  }

  ui.chat.channel = threads[0].channel;
  ui.chat.studentId = threads[0].student.id;
  return threads[0];
}

function getActiveChatThread() {
  return getChatThreads().find((thread) =>
    thread.channel === ui.chat.channel && thread.student.id === ui.chat.studentId
  ) || ensureActiveChatSelection();
}

function formatChatTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return new Intl.DateTimeFormat(getLanguage() === "kz" ? "kk-KZ" : getLanguage() === "en" ? "en-US" : "ru-RU", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function markActiveChatRead(thread) {
  const account = currentAccount();
  if (!account || !thread) {
    return;
  }
  let changed = false;
  state.messages = (state.messages || []).map((message) => {
    if (
      message.channel !== thread.channel ||
      message.studentId !== thread.student.id ||
      message.fromAccountId === account.id ||
      (message.readBy || []).includes(account.id)
    ) {
      return message;
    }
    changed = true;
    return {
      ...message,
      readBy: [...(message.readBy || []), account.id],
    };
  });
  if (changed) {
    persist();
  }
}

function renderChat() {
  if (!elements.chatThreadList) {
    return;
  }
  const account = currentAccount();
  elements.chatListHeading.textContent = t("heading.chatList");
  elements.chatListText.textContent = t("heading.chatListText");
  elements.chatInput.placeholder = t("chat.placeholder");
  elements.chatSendButton.textContent = t("chat.send");

  if (!account) {
    elements.chatThreadList.innerHTML = "";
    elements.chatMessages.innerHTML = "";
    return;
  }
  if (ui.activeView !== "chat") {
    return;
  }

  const threads = getChatThreads();
  const activeThread = ensureActiveChatSelection();
  elements.chatThreadList.innerHTML = threads.length
    ? threads.map((thread) => `
      <button
        class="chat-thread ${activeThread?.channel === thread.channel && activeThread?.student.id === thread.student.id ? "active" : ""}"
        type="button"
        data-channel="${escapeHtml(thread.channel)}"
        data-student-id="${escapeHtml(thread.student.id)}"
      >
        <span class="chat-avatar">${escapeHtml(getInitials(thread.title) || "C")}</span>
        <span class="chat-thread-main">
          <span class="chat-thread-name">${escapeHtml(thread.title)}</span>
          <span class="chat-thread-meta">${escapeHtml(thread.lastMessage?.text || thread.meta)}</span>
        </span>
        ${thread.unread ? `<span class="chat-thread-badge">${escapeHtml(String(thread.unread))}</span>` : ""}
      </button>
    `).join("")
    : `<div class="chat-empty">${escapeHtml(t("heading.chatEmptyText"))}</div>`;

  if (!activeThread) {
    elements.chatThreadTitle.textContent = t("heading.chatEmpty");
    elements.chatThreadSubtitle.textContent = t("heading.chatEmptyText");
    elements.chatMessages.innerHTML = `<div class="chat-empty">${escapeHtml(t("heading.chatEmptyText"))}</div>`;
    elements.chatCallButton.classList.add("hidden");
    elements.chatInput.disabled = true;
    elements.chatSendButton.disabled = true;
    return;
  }

  const contactConfig = CHAT_CONTACTS[activeThread.channel];
  const roleLabel = t(contactConfig.labelKey);
  const callPhone = account.role === "student" ? contactConfig.phone : (activeThread.student.phone || contactConfig.phone);
  elements.chatThreadTitle.textContent = account.role === "student" ? roleLabel : activeThread.student.name;
  elements.chatThreadSubtitle.textContent = account.role === "student"
    ? `${roleLabel} · ${contactConfig.phone}`
    : `${activeThread.student.group} · ${roleLabel}`;
  elements.chatCallButton.textContent = `${t("chat.call")} ${callPhone}`;
  elements.chatCallButton.href = `tel:${callPhone}`;
  elements.chatCallButton.classList.remove("hidden");
  elements.chatInput.disabled = false;
  elements.chatSendButton.disabled = false;

  const messages = getVisibleChatMessages(account)
    .filter((message) => message.channel === activeThread.channel && message.studentId === activeThread.student.id)
    .sort((left, right) => String(left.createdAt).localeCompare(String(right.createdAt)));

  elements.chatMessages.innerHTML = messages.length
    ? messages.map((message) => {
      const own = message.fromAccountId === account.id;
      const sender = message.fromName || enumLabel("role", message.fromRole);
      return `
        <div class="chat-bubble ${own ? "own" : "other"}">
          <div class="chat-bubble-head">${escapeHtml(`${sender} · ${formatChatTime(message.createdAt)}`)}</div>
          <div class="chat-bubble-text">${escapeHtml(message.text)}</div>
        </div>
      `;
    }).join("")
    : `<div class="chat-empty">${escapeHtml(t("chat.noMessages"))}</div>`;
  elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
  markActiveChatRead(activeThread);
  renderChatUnreadBadge();
}

function handleChatThreadClick(event) {
  const button = event.target.closest("[data-channel][data-student-id]");
  if (!button) {
    return;
  }
  ui.chat.channel = button.dataset.channel;
  ui.chat.studentId = button.dataset.studentId;
  renderChat();
  renderChatUnreadBadge();
}

function handleChatSubmit(event) {
  event.preventDefault();
  const account = currentAccount();
  const thread = getActiveChatThread();
  const text = elements.chatInput.value.trim();
  if (!account || !thread) {
    return;
  }
  if (!text) {
    showToast(t("toast.emptyMessage"));
    return;
  }

  const message = normalizeMessage({
    id: uid("message"),
    channel: thread.channel,
    studentId: thread.student.id,
    fromAccountId: account.id,
    fromRole: account.role,
    fromName: account.name,
    text,
    createdAt: new Date().toISOString(),
    readBy: [account.id],
  });
  state.messages = [...(state.messages || []), message];
  elements.chatInput.value = "";
  persist();
  renderChat();
  renderChatUnreadBadge();
  showToast(t("toast.messageSent"));
}

function makeStudentChatChannel(leftStudentId, rightStudentId) {
  return [String(leftStudentId || ""), String(rightStudentId || "")]
    .filter(Boolean)
    .sort()
    .join(":")
    .replace(/^/, "student:");
}

function isStudentChatChannel(channel) {
  return String(channel || "").startsWith("student:");
}

function parseStudentChatChannel(channel) {
  return String(channel || "").replace(/^student:/, "").split(":").filter(Boolean);
}

function chatThreadMatchesMessage(thread, message) {
  if (!thread || !message || message.channel !== thread.channel) {
    return false;
  }
  if (isStudentChatChannel(thread.channel)) {
    return true;
  }
  return message.studentId === thread.student.id;
}

function getVisibleChatMessages(account = currentAccount()) {
  if (!account) {
    return [];
  }
  const linkedStudent = getLinkedStudent(account);
  return (state.messages || []).filter((message) => {
    if (account.role === "student") {
      if (!linkedStudent) {
        return false;
      }
      if (CHAT_CONTACTS[message.channel]) {
        return message.studentId === linkedStudent.id;
      }
      return isStudentChatChannel(message.channel) && parseStudentChatChannel(message.channel).includes(linkedStudent.id);
    }
    if (account.role === "curator") {
      return message.channel === "curator";
    }
    if (account.role === "admin") {
      return message.channel === "admin";
    }
    return false;
  });
}

function getThreadMessages(thread, account = currentAccount()) {
  return getVisibleChatMessages(account)
    .filter((message) => chatThreadMatchesMessage(thread, message))
    .sort((left, right) => String(left.createdAt).localeCompare(String(right.createdAt)));
}

function getThreadUnreadCount(channel, studentId, account = currentAccount()) {
  if (!account) {
    return 0;
  }
  return getVisibleChatMessages(account).filter((message) => {
    const inThread = isStudentChatChannel(channel)
      ? message.channel === channel
      : message.channel === channel && message.studentId === studentId;
    return inThread && message.fromAccountId !== account.id && !(message.readBy || []).includes(account.id);
  }).length;
}

function getChatThreads() {
  const account = currentAccount();
  if (!account) {
    return [];
  }

  if (account.role === "student") {
    const student = getLinkedStudent(account);
    if (!student) {
      return [];
    }
    const serviceThreads = Object.entries(CHAT_CONTACTS).map(([channel, config]) => {
      const thread = {
        channel,
        student,
        title: t(config.studentLabelKey),
        meta: config.phone,
      };
      const messages = getThreadMessages(thread, account);
      return {
        ...thread,
        unread: getThreadUnreadCount(channel, student.id, account),
        lastMessage: messages.at(-1) || null,
      };
    });
    const peers = state.students
      .filter((item) => item.id !== student.id && item.group === student.group)
      .map((peer) => {
        const channel = makeStudentChatChannel(student.id, peer.id);
        const thread = {
          channel,
          student: peer,
          ownerStudent: student,
          title: peer.name,
          meta: `${t("chat.students")} · ${peer.group}`,
        };
        const messages = getThreadMessages(thread, account);
        return {
          ...thread,
          unread: getThreadUnreadCount(channel, peer.id, account),
          lastMessage: messages.at(-1) || null,
        };
      });
    return [...serviceThreads, ...peers].sort((left, right) =>
      right.unread - left.unread ||
      String(right.lastMessage?.createdAt || "").localeCompare(String(left.lastMessage?.createdAt || "")) ||
      left.title.localeCompare(right.title, "ru")
    );
  }

  const channel = getChatChannelForAccount(account);
  const sourceStudents = getScopeStudents().length ? getScopeStudents() : state.students;
  return sourceStudents
    .map((student) => {
      const thread = {
        channel,
        student,
        title: student.name,
        meta: `${student.group} · ${student.phone || t("misc.noContacts")}`,
      };
      const messages = getThreadMessages(thread, account);
      return {
        ...thread,
        unread: getThreadUnreadCount(channel, student.id, account),
        lastMessage: messages.at(-1) || null,
      };
    })
    .sort((left, right) =>
      right.unread - left.unread ||
      String(right.lastMessage?.createdAt || "").localeCompare(String(left.lastMessage?.createdAt || "")) ||
      left.title.localeCompare(right.title, "ru")
    );
}

function ensureActiveChatSelection() {
  const account = currentAccount();
  const threads = getChatThreads();
  if (!account || !threads.length) {
    ui.chat.studentId = "";
    return null;
  }
  if (account.role !== "student") {
    ui.chat.channel = getChatChannelForAccount(account);
  }
  const existing = threads.find((thread) =>
    thread.channel === ui.chat.channel && thread.student.id === ui.chat.studentId
  );
  if (existing) {
    return existing;
  }
  ui.chat.channel = threads[0].channel;
  ui.chat.studentId = threads[0].student.id;
  return threads[0];
}

function getActiveChatThread() {
  return getChatThreads().find((thread) =>
    thread.channel === ui.chat.channel && thread.student.id === ui.chat.studentId
  ) || ensureActiveChatSelection();
}

function markActiveChatRead(thread) {
  const account = currentAccount();
  if (!account || !thread) {
    return;
  }
  let changed = false;
  state.messages = (state.messages || []).map((message) => {
    if (
      !chatThreadMatchesMessage(thread, message) ||
      message.fromAccountId === account.id ||
      (message.readBy || []).includes(account.id)
    ) {
      return message;
    }
    changed = true;
    return {
      ...message,
      readBy: [...(message.readBy || []), account.id],
    };
  });
  if (changed) {
    persist();
  }
}

function renderChatAttachmentPreview() {
  if (!elements.chatFilePreview || !elements.chatMediaInput) {
    return;
  }
  const files = [...(elements.chatMediaInput.files || [])];
  elements.chatFilePreview.textContent = files.length
    ? files.map((file) => file.name).join(", ")
    : "";
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error || new Error("File read failed"));
    reader.readAsDataURL(file);
  });
}

async function readChatAttachments() {
  const files = [...(elements.chatMediaInput?.files || [])];
  const attachments = [];
  for (const file of files) {
    if (file.size > CHAT_MEDIA_MAX_BYTES) {
      showToast(t("chat.fileTooLarge"));
      return null;
    }
    attachments.push({
      name: file.name,
      type: file.type || "application/octet-stream",
      size: file.size,
      dataUrl: await readFileAsDataUrl(file),
    });
  }
  return attachments;
}

function renderMessageAttachments(attachments = []) {
  if (!attachments.length) {
    return "";
  }
  return `
    <div class="chat-attachments">
      ${attachments.map((file) => {
        const name = escapeHtml(file.name || "file");
        const href = escapeHtml(file.dataUrl || "#");
        if (String(file.type || "").startsWith("image/")) {
          return `<a class="chat-attachment" href="${href}" download="${name}" target="_blank" rel="noopener"><img src="${href}" alt="${name}"></a>`;
        }
        return `<a class="chat-attachment" href="${href}" download="${name}" target="_blank" rel="noopener">${t("chat.attach")}: ${name}</a>`;
      }).join("")}
    </div>
  `;
}

function renderChat() {
  if (!elements.chatThreadList) {
    return;
  }
  const account = currentAccount();
  elements.chatListHeading.textContent = t("heading.chatList");
  elements.chatListText.textContent = t("heading.chatListText");
  elements.chatInput.placeholder = t("chat.placeholder");
  elements.chatSendButton.textContent = t("chat.send");
  elements.chatClearButton.textContent = t("chat.clear");
  const chatAttachButton = document.querySelector(".chat-attach");
  if (chatAttachButton) {
    chatAttachButton.textContent = t("chat.attach");
  }

  if (!account) {
    elements.chatThreadList.innerHTML = "";
    elements.chatMessages.innerHTML = "";
    return;
  }
  if (ui.activeView !== "chat") {
    return;
  }

  const threads = getChatThreads();
  const activeThread = ensureActiveChatSelection();
  elements.chatThreadList.innerHTML = threads.length
    ? threads.map((thread) => `
      <button
        class="chat-thread ${activeThread?.channel === thread.channel && activeThread?.student.id === thread.student.id ? "active" : ""}"
        type="button"
        data-channel="${escapeHtml(thread.channel)}"
        data-student-id="${escapeHtml(thread.student.id)}"
      >
        <span class="chat-avatar">${escapeHtml(getInitials(thread.title) || "C")}</span>
        <span class="chat-thread-main">
          <span class="chat-thread-name">${escapeHtml(thread.title)}</span>
          <span class="chat-thread-meta">${escapeHtml(thread.lastMessage?.text || thread.lastMessage?.attachments?.[0]?.name || thread.meta)}</span>
        </span>
        ${thread.unread ? `<span class="chat-thread-badge">${escapeHtml(String(thread.unread))}</span>` : ""}
      </button>
    `).join("")
    : `<div class="chat-empty">${escapeHtml(t("heading.chatEmptyText"))}</div>`;

  if (!activeThread) {
    elements.chatThreadTitle.textContent = t("heading.chatEmpty");
    elements.chatThreadSubtitle.textContent = t("heading.chatEmptyText");
    elements.chatMessages.innerHTML = `<div class="chat-empty">${escapeHtml(t("heading.chatEmptyText"))}</div>`;
    elements.chatCallButton.classList.add("hidden");
    elements.chatClearButton.classList.add("hidden");
    elements.chatInput.disabled = true;
    elements.chatSendButton.disabled = true;
    return;
  }

  const contactConfig = CHAT_CONTACTS[activeThread.channel];
  const roleLabel = contactConfig ? t(contactConfig.labelKey) : t("chat.withStudent");
  const isStudentPeer = isStudentChatChannel(activeThread.channel);
  const callPhone = contactConfig
    ? account.role === "student" ? contactConfig.phone : (activeThread.student.phone || contactConfig.phone)
    : activeThread.student.phone;
  elements.chatThreadTitle.textContent = account.role === "student" ? (contactConfig ? roleLabel : activeThread.student.name) : activeThread.student.name;
  elements.chatThreadSubtitle.textContent = account.role === "student"
    ? `${roleLabel}${callPhone ? ` · ${callPhone}` : ""}`
    : `${activeThread.student.group} · ${roleLabel}`;
  elements.chatCallButton.textContent = callPhone ? `${t("chat.call")} ${callPhone}` : t("chat.call");
  elements.chatCallButton.href = callPhone ? `tel:${callPhone}` : "#";
  elements.chatCallButton.classList.toggle("hidden", !callPhone);
  elements.chatClearButton.classList.remove("hidden");
  elements.chatInput.disabled = false;
  elements.chatSendButton.disabled = false;

  const messages = getThreadMessages(activeThread, account);
  elements.chatMessages.innerHTML = messages.length
    ? messages.map((message) => {
      const own = message.fromAccountId === account.id;
      const sender = message.fromName || enumLabel("role", message.fromRole);
      return `
        <div class="chat-bubble ${own ? "own" : "other"}">
          <div class="chat-bubble-head">${escapeHtml(`${sender} · ${formatChatTime(message.createdAt)}`)}</div>
          ${message.text ? `<div class="chat-bubble-text">${escapeHtml(message.text)}</div>` : ""}
          ${renderMessageAttachments(message.attachments)}
        </div>
      `;
    }).join("")
    : `<div class="chat-empty">${escapeHtml(t("chat.noMessages"))}</div>`;
  elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
  markActiveChatRead(activeThread);
  renderChatUnreadBadge();
}

async function handleChatSubmit(event) {
  event.preventDefault();
  const account = currentAccount();
  const thread = getActiveChatThread();
  const text = elements.chatInput.value.trim();
  if (!account || !thread) {
    return;
  }
  const attachments = await readChatAttachments();
  if (attachments === null) {
    return;
  }
  if (!text && !attachments.length) {
    showToast(t("toast.emptyMessage"));
    return;
  }

  const linkedStudent = getLinkedStudent(account);
  const messageStudentId = isStudentChatChannel(thread.channel) && linkedStudent ? linkedStudent.id : thread.student.id;
  const message = normalizeMessage({
    id: uid("message"),
    channel: thread.channel,
    studentId: messageStudentId,
    fromAccountId: account.id,
    fromRole: account.role,
    fromName: account.name,
    text,
    attachments,
    createdAt: new Date().toISOString(),
    readBy: [account.id],
  });
  state.messages = [...(state.messages || []), message];
  elements.chatInput.value = "";
  if (elements.chatMediaInput) {
    elements.chatMediaInput.value = "";
  }
  renderChatAttachmentPreview();
  persist();
  renderChat();
  renderChatUnreadBadge();
  showToast(t("toast.messageSent"));
}

function buildChatClearRequest(thread) {
  return {
    channel: thread.channel,
    studentId: isStudentChatChannel(thread.channel) ? "" : thread.student.id,
  };
}

function clearActiveChat() {
  const thread = getActiveChatThread();
  if (!thread || !confirm(t("confirm.clearChat"))) {
    return;
  }
  state.messages = (state.messages || []).filter((message) => !chatThreadMatchesMessage(thread, message));
  state.chatClearRequests = [buildChatClearRequest(thread)];
  persist();
  delete state.chatClearRequests;
  renderChat();
  renderChatUnreadBadge();
  showToast(t("toast.chatCleared"));
}

function getCurrentReportScopeKey() {
  return ui.activeGroup === GROUP_ALL ? GROUP_ALL : (ui.activeGroup || DEFAULT_GROUP);
}

function getCurrentReportScopeLabel() {
  return displayGroup(ui.activeGroup || DEFAULT_GROUP);
}

function renderAiGroupReportCard() {
  const hasCurrentAiReport = aiGroupReportState.analysis && aiGroupReportState.scopeKey === getCurrentReportScopeKey();

  if (aiGroupReportState.loading) {
    elements.reportAiMeta.textContent = t("misc.loading");
    elements.reportAiBody.innerHTML = `<p>${escapeHtml(t("misc.loading"))}</p>`;
    return;
  }

  if (hasCurrentAiReport) {
    elements.reportAiMeta.textContent = t("report.aiMeta", {
      group: aiGroupReportState.scopeLabel || getCurrentReportScopeLabel(),
      model: aiGroupReportState.model || "AI",
      date: formatDate(aiGroupReportState.generatedAt || today()),
    });
    elements.reportAiBody.innerHTML = markdownToHtml(aiGroupReportState.analysis) || `<p>${escapeHtml(t("report.aiPlaceholder"))}</p>`;
    return;
  }

  if (aiGroupReportState.error && aiGroupReportState.scopeKey === getCurrentReportScopeKey()) {
    elements.reportAiMeta.textContent = t("heading.reportAi");
    elements.reportAiBody.innerHTML = `<p>${escapeHtml(aiGroupReportState.error)}</p>`;
    return;
  }

  elements.reportAiMeta.textContent = hasReportForAnotherScope()
    ? t("report.aiStale")
    : t("report.aiPlaceholder");
  elements.reportAiBody.innerHTML = `<p>${escapeHtml(hasReportForAnotherScope() ? t("report.aiStale") : t("report.aiPlaceholder"))}</p>`;
}

function hasReportForAnotherScope() {
  return Boolean(aiGroupReportState.analysis && aiGroupReportState.scopeKey && aiGroupReportState.scopeKey !== getCurrentReportScopeKey());
}

function getFilteredAdminAccounts() {
  const search = ui.filters.adminSearch.trim().toLowerCase();
  return adminPanelState.accounts.filter((account) => {
    const matchesRole = ui.filters.adminRole === "all" || account.role === ui.filters.adminRole;
    const matchesSource = ui.filters.adminSource === "all" || account.source === ui.filters.adminSource;
    const activeKey = account.isActive ? "active" : "inactive";
    const matchesActive = ui.filters.adminActive === "all" || activeKey === ui.filters.adminActive;
    const matchesSearch = !search || `${account.name} ${account.email}`.toLowerCase().includes(search);
    return matchesRole && matchesSource && matchesActive && matchesSearch;
  });
}

function getLinkedStudentLabel(account) {
  if (!account.linkedStudentId) {
    return t("misc.none");
  }
  const student = state.students.find((item) => item.id === account.linkedStudentId);
  return student ? `${student.name} (${student.group})` : account.linkedStudentId;
}

function renderAdmin() {
  elements.adminSummaryHeading.textContent = t("heading.adminSummary");
  elements.adminSummaryText.textContent = t("heading.adminSummaryText");
  elements.adminAccountsHeading.textContent = t("heading.adminAccounts");
  elements.adminAccountsText.textContent = t("heading.adminAccountsText");

  if (!isAdmin()) {
    elements.adminStats.innerHTML = "";
    elements.adminSystemSummary.innerHTML = "";
    elements.adminAccountTableBody.innerHTML = "";
    elements.adminAccountsHelper.textContent = "";
    elements.adminAccountEmptyText.textContent = t("empty.accounts");
    elements.adminAccountEmptyState.classList.remove("hidden");
    return;
  }

  elements.adminRoleFilter.innerHTML = [
    `<option value="all">${escapeHtml(t("filter.allRoles"))}</option>`,
    ...ACCOUNT_ROLES.map((role) => `
      <option value="${escapeHtml(role)}" ${ui.filters.adminRole === role ? "selected" : ""}>
        ${escapeHtml(enumLabel("role", role))}
      </option>
    `),
  ].join("");

  elements.adminSourceFilter.innerHTML = [
    `<option value="all">${escapeHtml(t("filter.allSources"))}</option>`,
    `<option value="demo" ${ui.filters.adminSource === "demo" ? "selected" : ""}>${escapeHtml(t("account.sourceDemo"))}</option>`,
    `<option value="registered" ${ui.filters.adminSource === "registered" ? "selected" : ""}>${escapeHtml(t("account.sourceRegistered"))}</option>`,
  ].join("");

  elements.adminActiveFilter.innerHTML = [
    `<option value="all">${escapeHtml(t("filter.allAccessStatuses"))}</option>`,
    `<option value="active" ${ui.filters.adminActive === "active" ? "selected" : ""}>${escapeHtml(t("account.statusActive"))}</option>`,
    `<option value="inactive" ${ui.filters.adminActive === "inactive" ? "selected" : ""}>${escapeHtml(t("account.statusInactive"))}</option>`,
  ].join("");

  elements.adminSearch.value = ui.filters.adminSearch;
  elements.adminSearch.placeholder = t("search.accounts");

  if (!adminPanelState.loaded) {
    if (!adminPanelState.loading) {
      refreshAdminPanel({ silent: true });
    }
    elements.adminStats.innerHTML = statCard(t("misc.loading"), "…", t("view.admin.title"), "blue");
    elements.adminAccountsHelper.textContent = t("misc.loading");
    elements.adminSystemSummary.innerHTML = `<div class="summary-row"><strong>${escapeHtml(t("misc.loading"))}</strong></div>`;
    elements.adminAccountTableBody.innerHTML = "";
    elements.adminAccountEmptyText.textContent = t("misc.loading");
    elements.adminAccountEmptyState.classList.remove("hidden");
    return;
  }

  const stats = adminPanelState.stats || {};
  elements.adminStats.innerHTML = [
    statCard(t("misc.loginProfiles"), stats.totalAccounts || 0, t("misc.totalAccounts"), "blue"),
    statCard(t("misc.registeredUsers"), stats.registeredUsers || 0, t("misc.registeredUsers"), "green"),
    statCard(t("misc.activeAccounts"), stats.activeAccounts || 0, t("account.statusActive"), "yellow"),
    statCard(t("misc.groupsCount"), stats.groupsCount || 0, t("misc.groupsCount"), "red"),
  ].join("");

  elements.adminAccountsNote.textContent = t("heading.adminAccountsNote");
  elements.adminAccountsHelper.textContent = stats.registeredUsers
    ? t("heading.adminAccountsHelper")
    : t("heading.adminAccountsHelperEmpty");
  elements.adminSystemSummary.innerHTML = [
    { label: t("misc.studentCards"), value: stats.totalStudents ?? 0 },
    { label: t("settings.entries"), value: stats.totalEntries ?? 0 },
    { label: t("settings.events"), value: stats.totalEvents ?? 0 },
    { label: t("misc.demoAccounts"), value: stats.demoAccounts ?? 0 },
    { label: t("misc.inactiveAccounts"), value: stats.inactiveAccounts ?? 0 },
    { label: t("misc.highRisk"), value: stats.highRiskStudents ?? 0 },
  ].map((row) => `
    <div class="summary-row">
      <strong>${escapeHtml(row.label)}</strong>
      <span>${escapeHtml(row.value)}</span>
    </div>
  `).join("");

  const accounts = getFilteredAdminAccounts();
  const adminTableLabels = {
    account: t("table.accountName"),
    email: t("table.accountEmail"),
    role: t("label.accountRole"),
    source: t("table.source"),
    group: t("table.group"),
    linked: t("label.accountLinkedStudent"),
    status: t("table.status"),
    created: t("table.createdAt"),
    actions: ({ ru: "Действия", kz: "Әрекеттер", en: "Actions" })[getLanguage()] || "Действия",
  };
  elements.adminAccountTableBody.innerHTML = accounts.map((account) => {
    const actions = account.isDemo
      ? `<span class="pill pill-info">${escapeHtml(t("settings.profileProtected"))}</span>`
      : `
        <div class="action-group">
          <button class="action-btn" type="button" data-action="edit-account" data-id="${escapeHtml(account.id)}">✏️</button>
          <button class="action-btn del" type="button" data-action="delete-account" data-id="${escapeHtml(account.id)}" data-name="${escapeHtml(account.name)}">🗑</button>
        </div>
      `;

    return `
      <tr>
        <td class="admin-cell-account" data-label="${escapeHtml(adminTableLabels.account)}">
          <div class="student-name">${escapeHtml(account.name)}</div>
          <div class="student-group">${escapeHtml(account.id)}</div>
        </td>
        <td class="admin-cell-email" data-label="${escapeHtml(adminTableLabels.email)}">${escapeHtml(account.email || t("misc.none"))}</td>
        <td class="admin-cell-role" data-label="${escapeHtml(adminTableLabels.role)}"><span class="pill pill-info">${escapeHtml(enumLabel("role", account.role))}</span></td>
        <td class="admin-cell-source" data-label="${escapeHtml(adminTableLabels.source)}">${escapeHtml(accountSourceLabel(account.source))}</td>
        <td class="admin-cell-group" data-label="${escapeHtml(adminTableLabels.group)}">${escapeHtml(account.group || t("misc.none"))}</td>
        <td class="admin-cell-linked" data-label="${escapeHtml(adminTableLabels.linked)}">${escapeHtml(getLinkedStudentLabel(account))}</td>
        <td class="admin-cell-status" data-label="${escapeHtml(adminTableLabels.status)}"><span class="pill ${account.isActive ? "pill-active" : "pill-warn"}">${escapeHtml(accountStatusLabel(account.isActive))}</span></td>
        <td class="admin-cell-created" data-label="${escapeHtml(adminTableLabels.created)}">${escapeHtml(account.createdAt ? formatDate(account.createdAt) : t("misc.none"))}</td>
        <td class="admin-cell-actions" data-label="${escapeHtml(adminTableLabels.actions)}">${actions}</td>
      </tr>
    `;
  }).join("");

  elements.adminAccountEmptyText.textContent = t("empty.accounts");
  elements.adminAccountEmptyState.classList.toggle("hidden", Boolean(accounts.length));
}

function renderAdminAccountModalTexts() {
  const isEditing = Boolean(ui.editing.accountId);
  const currentRole = elements.adminAccountRole.value || "student";
  const groupCopy = getAdminGroupCopy();
  elements.adminAccountModalTitle.textContent = t(isEditing ? "modal.admin.edit" : "modal.admin.new");
  elements.adminAccountNameLabel.textContent = t("label.accountName");
  elements.adminAccountEmailLabel.textContent = t("label.accountEmail");
  elements.adminAccountPasswordLabel.textContent = t("label.accountPassword");
  elements.adminAccountRoleLabel.textContent = t("label.accountRole");
  elements.adminAccountLinkedStudentLabel.textContent = t("label.accountLinkedStudent");
  elements.adminAccountGroupLabel.textContent = t("label.accountGroup");
  elements.adminAccountStatusLabel.textContent = t("label.accountStatus");
  elements.adminAccountRole.innerHTML = ACCOUNT_ROLES.map((role) => `
    <option value="${escapeHtml(role)}" ${currentRole === role ? "selected" : ""}>
      ${escapeHtml(enumLabel("role", role))}
    </option>
  `).join("");
  elements.adminAccountGroupMode.innerHTML = `
    <option value="existing">${escapeHtml(groupCopy.existingMode)}</option>
    <option value="new">${escapeHtml(groupCopy.newMode)}</option>
  `;
  elements.adminAccountNewGroup.placeholder = groupCopy.newPlaceholder;
  elements.adminAccountPassword.placeholder = t(isEditing ? "placeholder.accountPasswordOptional" : "placeholder.accountPasswordRequired");
  elements.adminAccountPasswordHint.textContent = t(isEditing ? "placeholder.accountPasswordOptional" : "placeholder.accountPasswordRequired");
  elements.adminAccountCancelButton.textContent = t("button.cancel");
  elements.adminAccountSaveButton.textContent = t(isEditing ? "button.updateAccount" : "button.createAccount");
}

function getAdminGroupCopy() {
  return {
    ru: {
      existingMode: "Выбрать существующую группу",
      newMode: "Создать новую группу",
      selectGroup: "Выберите группу",
      newPlaceholder: "Например, ИС25-1А",
      existingHint: "Куратор получит доступ только к выбранной группе и её данным.",
      newHint: "Будет создано отдельное пустое пространство: без студентов, записей, мероприятий, плана и документов.",
      groupRequired: "Выберите существующую группу или укажите название новой.",
      groupExists: "Такая группа уже существует. Выберите её в списке существующих групп.",
    },
    kz: {
      existingMode: "Бар топты таңдау",
      newMode: "Жаңа топ құру",
      selectGroup: "Топты таңдаңыз",
      newPlaceholder: "Мысалы, ИС25-1А",
      existingHint: "Куратор тек таңдалған топқа және оның деректеріне қол жеткізеді.",
      newHint: "Студенттерсіз, жазбаларсыз, іс-шараларсыз, жоспарсыз және құжаттарсыз жеке бос кеңістік құрылады.",
      groupRequired: "Бар топты таңдаңыз немесе жаңа топтың атауын енгізіңіз.",
      groupExists: "Мұндай топ бар. Оны бар топтар тізімінен таңдаңыз.",
    },
    en: {
      existingMode: "Choose an existing group",
      newMode: "Create a new group",
      selectGroup: "Select a group",
      newPlaceholder: "For example, IS25-1A",
      existingHint: "The curator will only have access to the selected group and its data.",
      newHint: "A separate empty workspace will be created without students, records, events, a plan, or documents.",
      groupRequired: "Select an existing group or enter a new group name.",
      groupExists: "This group already exists. Choose it from the existing groups list.",
    },
  }[getLanguage()] || {};
}

function populateAdminStudentOptions(selected = "") {
  const students = state.students
    .slice()
    .sort((left, right) => `${left.group} ${left.name}`.localeCompare(`${right.group} ${right.name}`, "ru"));

  elements.adminAccountLinkedStudent.innerHTML = [
    `<option value="">${escapeHtml(t("misc.none"))}</option>`,
    ...students.map((student) => `
      <option value="${escapeHtml(student.id)}" ${student.id === selected ? "selected" : ""}>
        ${escapeHtml(`${student.name} (${student.group})`)}
      </option>
    `),
  ].join("");
}

function populateAdminGroupOptions(selected = "") {
  const groupCopy = getAdminGroupCopy();
  const groups = getAllGroups();
  elements.adminAccountExistingGroup.innerHTML = [
    `<option value="">${escapeHtml(groupCopy.selectGroup)}</option>`,
    ...groups.map((group) => `
      <option value="${escapeHtml(group)}" ${group === selected ? "selected" : ""}>
        ${escapeHtml(group)}
      </option>
    `),
  ].join("");
}

function updateAdminAccountRoleState() {
  const isStudentRole = elements.adminAccountRole.value === "student";
  const isCuratorRole = elements.adminAccountRole.value === "curator";
  elements.adminAccountStudentRow.classList.toggle("hidden", !isStudentRole);
  elements.adminAccountLinkedStudent.disabled = !isStudentRole;
  elements.adminAccountGroup.classList.toggle("hidden", isCuratorRole);
  elements.adminAccountCuratorGroupBuilder.classList.toggle("hidden", !isCuratorRole);

  if (isCuratorRole) {
    elements.adminAccountLinkedStudent.value = "";
    updateAdminAccountGroupMode();
    refreshCustomSelects();
    return;
  }

  if (!isStudentRole) {
    elements.adminAccountLinkedStudent.value = "";
    elements.adminAccountGroup.readOnly = false;
    refreshCustomSelects();
    return;
  }

  const selectedStudent = state.students.find((student) => student.id === elements.adminAccountLinkedStudent.value);
  const hasLinkedStudent = Boolean(selectedStudent);
  elements.adminAccountGroup.readOnly = hasLinkedStudent;
  if (hasLinkedStudent) {
    elements.adminAccountGroup.value = selectedStudent.group || "";
  }
  refreshCustomSelects();
}

function updateAdminAccountGroupMode() {
  const isNewGroup = elements.adminAccountGroupMode.value === "new";
  const groupCopy = getAdminGroupCopy();
  elements.adminAccountExistingGroupRow.classList.toggle("hidden", isNewGroup);
  elements.adminAccountNewGroupRow.classList.toggle("hidden", !isNewGroup);
  elements.adminAccountGroupHint.textContent = isNewGroup ? groupCopy.newHint : groupCopy.existingHint;
  refreshCustomSelects();
}

function getAdminAccountGroupValue() {
  if (elements.adminAccountRole.value !== "curator") {
    return elements.adminAccountGroup.value.trim().replace(/\s+/g, " ");
  }
  const rawValue = elements.adminAccountGroupMode.value === "new"
    ? elements.adminAccountNewGroup.value
    : elements.adminAccountExistingGroup.value;
  return String(rawValue || "").trim().replace(/\s+/g, " ");
}

function openAdminAccountModal(accountId = null) {
  if (!isAdmin()) {
    return;
  }

  ui.editing.accountId = accountId;
  const account = accountId
    ? adminPanelState.accounts.find((item) => item.id === accountId)
    : null;

  if (account?.isDemo) {
    return;
  }

  elements.adminAccountName.value = account?.name || "";
  elements.adminAccountEmail.value = account?.email || "";
  elements.adminAccountPassword.value = "";
  elements.adminAccountRole.value = account?.role || "student";
  populateAdminStudentOptions(account?.linkedStudentId || "");
  populateAdminGroupOptions(account?.group || "");
  elements.adminAccountLinkedStudent.value = account?.linkedStudentId || "";
  elements.adminAccountGroup.value = account?.group || "";
  elements.adminAccountGroupMode.value = "existing";
  elements.adminAccountExistingGroup.value = account?.group || DEFAULT_GROUP;
  elements.adminAccountNewGroup.value = "";
  elements.adminAccountStatus.checked = account ? account.isActive !== false : true;
  renderAdminAccountModalTexts();
  elements.adminAccountRole.value = account?.role || "student";
  elements.adminAccountGroupMode.value = "existing";
  populateAdminGroupOptions(account?.group || DEFAULT_GROUP);
  updateAdminAccountRoleState();
  refreshCustomSelects();
  openModal("adminAccountModalOverlay");
}

function validateAccountPassword(password) {
  const value = String(password || "");
  return value.length >= 8
    && /[A-ZА-ЯЁӘҒҚҢӨҰҮҺІ]/u.test(value)
    && /[^\p{L}\p{N}\s]/u.test(value);
}

async function handleAdminAccountSubmit(event) {
  event.preventDefault();
  if (!isAdmin()) {
    return;
  }

  const role = elements.adminAccountRole.value;
  const linkedStudentId = elements.adminAccountLinkedStudent.value;
  const group = getAdminAccountGroupValue();
  const createGroup = role === "curator" && elements.adminAccountGroupMode.value === "new";
  const payload = {
    name: elements.adminAccountName.value.trim(),
    email: elements.adminAccountEmail.value.trim(),
    password: elements.adminAccountPassword.value,
    role,
    group,
    createGroup,
    linkedStudentId: role === "student" ? linkedStudentId : "",
    isActive: elements.adminAccountStatus.checked,
  };

  if (!payload.name || !payload.email) {
    showToast(t("toast.required"));
    return;
  }
  if ((!ui.editing.accountId || payload.password) && !validateAccountPassword(payload.password)) {
    showToast(t("placeholder.accountPasswordRequired"));
    return;
  }
  if (role === "student" && !linkedStudentId && !payload.group) {
    showToast(t("toast.required"));
    return;
  }
  if (role === "curator" && !payload.group) {
    showToast(getAdminGroupCopy().groupRequired);
    return;
  }
  if (createGroup && getAllGroups().some((existingGroup) => existingGroup.toLocaleLowerCase("ru") === payload.group.toLocaleLowerCase("ru"))) {
    showToast(getAdminGroupCopy().groupExists);
    return;
  }

  const currentAccountId = state.session.accountId || getStoredSessionAccountId();
  const pathname = ui.editing.accountId
    ? `/api/admin/accounts/${encodeURIComponent(ui.editing.accountId)}`
    : "/api/admin/accounts";

  try {
    const response = await apiRequest(pathname, {
      method: ui.editing.accountId ? "PATCH" : "POST",
      headers: {
        "X-Account-Id": currentAccountId,
      },
      body: payload,
    });

    state = normalizeState(response.state);
    state.session.accountId = resolveSessionAccountId(state, currentAccountId);
    const activeCurrentAccount = state.accounts.find((account) => account.id === state.session.accountId);
    if (activeCurrentAccount?.isActive === false) {
      state.session.accountId = "";
    }
    saveSessionAccountId(state.session.accountId);
    await refreshAdminPanel({ silent: true });
    closeModal("adminAccountModalOverlay");
    renderAll();
    showToast(t("toast.savedAccount"));
  } catch (error) {
    console.error(error);
    showToast(error.message || t("toast.required"));
  }
}

function handleAdminAccountTableAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button || !isAdmin()) {
    return;
  }

  const { action, id, name } = button.dataset;
  if (action === "edit-account") {
    openAdminAccountModal(id);
  } else if (action === "delete-account") {
    deleteAdminAccount(id, name);
  }
}

async function deleteAdminAccount(accountId, accountName = "") {
  const account = adminPanelState.accounts.find((item) => item.id === accountId);
  const displayName = accountName || account?.name || accountId;
  if (!window.confirm(t("confirm.deleteAccount", { name: displayName }))) {
    return;
  }

  const currentAccountId = state.session.accountId || getStoredSessionAccountId();
  try {
    const response = await apiRequest(`/api/admin/accounts/${encodeURIComponent(accountId)}`, {
      method: "DELETE",
      headers: {
        "X-Account-Id": currentAccountId,
      },
    });

    state = normalizeState(response.state);
    state.session.accountId = resolveSessionAccountId(state, currentAccountId);
    saveSessionAccountId(state.session.accountId);
    await refreshAdminPanel({ silent: true });
    renderAll();
    showToast(t("toast.deletedAccount"));
  } catch (error) {
    console.error(error);
    showToast(error.message || t("toast.required"));
  }
}

function renderSettings() {
  elements.profileHeading.textContent = t("heading.profile");
  elements.profileHeadingText.textContent = t("heading.profileText");
  elements.storageHeading.textContent = t("heading.storage");
  elements.storageHeadingText.textContent = t("heading.storageText");
  elements.accessProfilesHeading.textContent = t("heading.accessProfiles");
  elements.accessProfilesText.textContent = t("heading.accessProfilesText");
  elements.collegeNameLabel.textContent = t("label.collegeName");
  elements.curatorNameLabel.textContent = t("label.curatorName");
  elements.curatorRoleLabel.textContent = t("label.curatorRole");
  elements.semesterLabel.textContent = t("label.semester");
  elements.reportNoteLabel.textContent = t("label.reportNote");
  elements.saveProfileButton.textContent = t("button.saveProfile");
  if (elements.exportJsonButton) {
    elements.exportJsonButton.textContent = t("button.exportJson");
  }
  elements.exportCsvButton.textContent = t("button.exportCsv");
  elements.exportStudentsCsvButton.textContent = t("button.exportStudentsCsv");
  elements.importJsonButton.textContent = t("button.importJson");
  elements.restoreDemoButton.textContent = t("button.restoreDemo");
  elements.clearStorageButton.textContent = t("button.clearStorage");
  fillProfileForm();
  renderSettingsSummary();
  renderSettingsAccountList();
}

function fillProfileForm() {
  const form = elements.profileForm;
  form.elements.namedItem("collegeName").value = state.profile.collegeName;
  form.elements.namedItem("curatorName").value = state.profile.curatorName;
  form.elements.namedItem("curatorRole").value = state.profile.curatorRole;
  form.elements.namedItem("semester").value = state.profile.semester;
  form.elements.namedItem("reportNote").value = state.profile.reportNote;
}

function renderSettingsSummary() {
  const account = currentAccount();
  const rows = [
    { label: t("settings.account"), value: account?.name || t("misc.notLinked") },
    { label: t("settings.language"), value: getLanguage().toUpperCase() },
    { label: t("settings.theme"), value: state.preferences.theme },
    { label: t("settings.students"), value: state.students.length },
    { label: t("settings.entries"), value: state.entries.length },
    { label: t("settings.events"), value: state.events.length },
    { label: t("settings.storage"), value: t("settings.storageValue") },
  ];
  elements.settingsSummary.innerHTML = rows
    .map((row) => `
      <div class="settings-row">
        <strong>${escapeHtml(row.label)}</strong>
        <span>${escapeHtml(row.value)}</span>
      </div>
    `)
    .join("");
}

function renderSettingsAccountList() {
  elements.settingsAccountList.innerHTML = `
    <div class="settings-account-card">
      <div class="settings-account-info">
        <div class="settings-account-top">
          <div>
            <strong>${escapeHtml(t("nav.adminItem"))}</strong>
            <div class="settings-account-meta">
              <span>${escapeHtml(t("heading.accessProfiles"))}</span>
            </div>
          </div>
          <div class="settings-account-badges">
            <span class="pill pill-info">${escapeHtml(t("heading.accessProfiles"))}</span>
          </div>
        </div>
        <p class="muted-text settings-account-note">${escapeHtml(t("heading.accessProfilesText"))}</p>
      </div>
      ${isAdmin() ? `
        <div class="settings-account-actions">
          <button class="btn btn-primary" type="button" data-action="open-admin">${escapeHtml(t("nav.adminItem"))}</button>
        </div>
      ` : ""}
    </div>
  `;
}

function renderModals() {
  renderEntryModalTexts();
  renderStudentModalTexts();
  renderEventModalTexts();
  renderAiModalTexts();
  renderAdminAccountModalTexts();
  renderStudentSelectOptions();
  renderEntryCategoryOptions();
  renderEventSelectOptions();
  renderStudentFormSelectOptions();
  renderEventFormSelectOptions();
  populateAdminStudentOptions(elements.adminAccountLinkedStudent?.value || "");
  populateAdminGroupOptions();
  updateAdminAccountRoleState();
}

function renderEntryModalTexts() {
  elements.entryModalTitle.textContent = ui.editing.entryId ? t("modal.entry.edit") : t("modal.entry.new");
  elements.entryTypeAchievement.textContent = `${ENTRY_TYPE_DEFS.achievement.icon} ${enumLabel("entryType", "achievement")}`;
  elements.entryTypeViolation.textContent = `${ENTRY_TYPE_DEFS.violation.icon} ${enumLabel("entryType", "violation")}`;
  elements.entryStudentLabel.textContent = t("label.entryStudent");
  elements.entryCategoryLabel.textContent = t("label.entryCategory");
  elements.entryDescriptionLabel.textContent = t("label.entryDescription");
  elements.entryPointsLabel.textContent = t("label.entryPoints");
  elements.entryDateLabel.textContent = t("label.entryDate");
  elements.entryEventLabel.textContent = t("label.entryEvent");
  elements.entryMeasureLabel.textContent = t("label.entryMeasure");
  elements.entryDescription.placeholder = t("placeholder.entryDescription");
  elements.entryMeasure.placeholder = t("placeholder.entryMeasure");
  elements.entryCancelButton.textContent = t("button.cancel");
  elements.entrySaveButton.textContent = t("button.save");
  updateEntryTypeButtons();
}

function renderStudentModalTexts() {
  elements.studentModalTitle.textContent = ui.editing.studentId ? t("modal.student.edit") : t("modal.student.new");
  elements.studentNameLabel.textContent = t("label.studentName");
  elements.studentGroupLabel.textContent = t("label.studentGroup");
  elements.studentCuratorLabel.textContent = t("label.studentCurator");
  elements.studentPhoneLabel.textContent = t("label.studentPhone");
  elements.studentParentContactLabel.textContent = t("label.studentParent");
  elements.studentEmailLabel.textContent = t("label.studentEmail");
  elements.studentBirthDateLabel.textContent = t("label.studentBirthDate");
  elements.studentFileNumberLabel.textContent = t("label.studentFileNumber");
  elements.studentFileStatusLabel.textContent = t("label.studentFileStatus");
  elements.studentStatusLabel.textContent = t("label.studentStatus");
  elements.studentRiskLabel.textContent = t("label.studentRisk");
  elements.studentAccountingStatusLabel.textContent = t("label.studentAccountingStatus");
  elements.studentFamilyStatusLabel.textContent = t("label.studentFamilyStatus");
  elements.studentHealthStatusLabel.textContent = t("label.studentHealthStatus");
  elements.studentRegistrationTypeLabel.textContent = t("label.studentRegistrationType");
  elements.studentOrphanStatusLabel.textContent = t("label.studentOrphanStatus");
  elements.studentRemarks2526Label.textContent = t("label.studentRemarks2526");
  if (elements.studentRiskHint) {
    elements.studentRiskHint.textContent = t("hint.studentRiskAuto");
  }
  elements.studentAddressLabel.textContent = t("label.studentAddress");
  elements.studentNoteLabel.textContent = t("label.studentNote");
  elements.studentCustomInfoLabel.textContent = t("label.studentCustomInfo");
  elements.studentCancelButton.textContent = t("button.cancel");
  elements.studentSaveButton.textContent = t("button.save");
}

function renderEventModalTexts() {
  elements.eventModalTitle.textContent = ui.editing.eventId ? t("modal.event.edit") : t("modal.event.new");
  elements.eventTitleLabel.textContent = t("label.eventTitle");
  elements.eventGroupLabel.textContent = t("label.eventGroup");
  elements.eventCategoryLabel.textContent = t("label.eventCategory");
  elements.eventDateFieldLabel.textContent = t("label.eventDate");
  elements.eventStatusLabel.textContent = t("label.eventStatus");
  elements.eventOwnerLabel.textContent = t("label.eventOwner");
  elements.eventParticipantsLabel.textContent = t("label.eventParticipants");
  elements.eventDescriptionLabel.textContent = t("label.eventDescription");
  elements.eventCancelButton.textContent = t("button.cancel");
  elements.eventSaveButton.textContent = t("button.save");
}

function renderAiModalTexts() {
  elements.aiModalTitle.textContent = t("modal.ai.title");
  elements.aiCloseButton.textContent = "OK";
  if (!elements.aiAnalysisBody.textContent.trim()) {
    elements.aiAnalysisBody.textContent = t("modal.ai.placeholder");
  }
}

function updateEntryTypeButtons() {
  elements.entryTypeAchievement.className = `toggle-opt ${ui.selectedEntryType === "achievement" ? "sel-ach" : ""}`;
  elements.entryTypeViolation.className = `toggle-opt ${ui.selectedEntryType === "violation" ? "sel-viol" : ""}`;
}

function renderStudentSelectOptions() {
  const students = isCurator() ? getScopeStudents() : [];
  if (!students.length && !ui.editing.entryId) {
    elements.entryStudent.innerHTML = `<option value="">${escapeHtml(t("toast.noStudents"))}</option>`;
    return;
  }
  const currentValue = elements.entryStudent.value;
  elements.entryStudent.innerHTML = [
    `<option value="">${escapeHtml(t("label.entryStudent"))}</option>`,
    ...students.map((student) => `
      <option value="${escapeHtml(student.id)}" ${student.id === currentValue ? "selected" : ""}>
        ${escapeHtml(`${student.name} (${student.group})`)}
      </option>
    `),
  ].join("");
}

function renderEntryCategoryOptions(selected = "") {
  const categories = ENTRY_CATEGORY_DEFS[ui.selectedEntryType];
  if (!categories.some((item) => item.key === selected)) {
    selected = categories[0].key;
  }
  elements.entryCategory.innerHTML = categories
    .map((category) => `
      <option value="${escapeHtml(category.key)}" ${selected === category.key ? "selected" : ""}>
        ${escapeHtml(category.labels[getLanguage()])}
      </option>
    `)
    .join("");
}

function renderEventSelectOptions(selected = "") {
  const currentEvents = getScopeEvents();
  elements.entryEvent.innerHTML = [
    `<option value="">${escapeHtml(t("misc.noEvent"))}</option>`,
    ...currentEvents.map((eventItem) => `
      <option value="${escapeHtml(eventItem.id)}" ${eventItem.id === selected ? "selected" : ""}>
        ${escapeHtml(eventItem.title)}
      </option>
    `),
  ].join("");
}

function renderStudentFormSelectOptions() {
  const statusValue = elements.studentStatus.value;
  const riskValue = elements.studentRisk.value;
  const fileValue = elements.studentFileStatus.value;
  const accountingValue = elements.studentAccountingStatus.value;
  const familyValue = elements.studentFamilyStatus.value;
  const healthValue = elements.studentHealthStatus.value;
  const registrationValue = elements.studentRegistrationType.value;
  const orphanValue = elements.studentOrphanStatus.value;
  elements.studentStatus.innerHTML = STUDENT_STATUS_DEFS
    .map((item) => `
      <option value="${escapeHtml(item.key)}" ${item.key === statusValue ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `)
    .join("");
  elements.studentRisk.innerHTML = RISK_DEFS
    .map((item) => `
      <option value="${escapeHtml(item.key)}" ${item.key === riskValue ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `)
    .join("");
  elements.studentRisk.disabled = true;
  elements.studentFileStatus.innerHTML = FILE_STATUS_DEFS
    .map((item) => `
      <option value="${escapeHtml(item.key)}" ${item.key === fileValue ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `)
    .join("");
  elements.studentAccountingStatus.innerHTML = ACCOUNTING_STATUS_DEFS
    .map((item) => `
      <option value="${escapeHtml(item.key)}" ${item.key === accountingValue ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `)
    .join("");
  elements.studentFamilyStatus.innerHTML = FAMILY_STATUS_DEFS
    .map((item) => `
      <option value="${escapeHtml(item.key)}" ${item.key === familyValue ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `)
    .join("");
  elements.studentHealthStatus.innerHTML = HEALTH_STATUS_DEFS
    .map((item) => `
      <option value="${escapeHtml(item.key)}" ${item.key === healthValue ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `)
    .join("");
  elements.studentRegistrationType.innerHTML = REGISTRATION_TYPE_DEFS
    .map((item) => `
      <option value="${escapeHtml(item.key)}" ${item.key === registrationValue ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `)
    .join("");
  elements.studentOrphanStatus.innerHTML = ORPHAN_STATUS_DEFS
    .map((item) => `
      <option value="${escapeHtml(item.key)}" ${item.key === orphanValue ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `)
    .join("");
}

function renderEventFormSelectOptions() {
  const categoryValue = elements.eventCategory.value;
  const statusValue = elements.eventStatus.value;
  elements.eventCategory.innerHTML = EVENT_CATEGORY_DEFS
    .map((item) => `
      <option value="${escapeHtml(item.key)}" ${item.key === categoryValue ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `)
    .join("");
  elements.eventStatus.innerHTML = EVENT_STATUS_DEFS
    .map((item) => `
      <option value="${escapeHtml(item.key)}" ${item.key === statusValue ? "selected" : ""}>
        ${escapeHtml(item.labels[getLanguage()])}
      </option>
    `)
    .join("");
}

function openEntryModal(entryId = null, eventId = "") {
  if (!isCurator()) {
    return;
  }
  ui.editing.entryId = entryId;
  if (entryId) {
    const entry = state.entries.find((item) => item.id === entryId);
    ui.selectedEntryType = entry.type;
    renderStudentSelectOptions();
    elements.entryStudent.value = entry.studentId;
    renderEntryCategoryOptions(entry.category);
    elements.entryDescription.value = entry.description;
    elements.entryPoints.value = entry.points;
    elements.entryDate.value = entry.date;
    renderEventSelectOptions(entry.eventId);
    elements.entryMeasure.value = entry.measure;
  } else {
    ui.selectedEntryType = "achievement";
    renderStudentSelectOptions();
    renderEntryCategoryOptions();
    elements.entryStudent.value = "";
    elements.entryDescription.value = "";
    elements.entryPoints.value = 5;
    elements.entryDate.value = today();
    renderEventSelectOptions(eventId);
    elements.entryEvent.value = eventId;
    elements.entryMeasure.value = "";
  }
  updateEntryTypeButtons();
  renderEntryModalTexts();
  openModal("entryModalOverlay");
}

function openStudentModal(studentId = null) {
  if (!isCurator()) {
    return;
  }
  ui.editing.studentId = studentId;
  if (studentId) {
    const student = state.students.find((item) => item.id === studentId);
    const assessment = getStudentRiskAssessment(student);
    elements.studentName.value = student.name;
    elements.studentGroup.value = student.group;
    elements.studentCurator.value = student.curator;
    elements.studentPhone.value = student.phone;
    elements.studentParentContact.value = student.parentContact;
    elements.studentEmail.value = student.email;
    elements.studentBirthDate.value = student.birthDate;
    elements.studentFileNumber.value = student.fileNumber;
    elements.studentFileStatus.value = student.fileStatus;
    elements.studentStatus.value = student.status;
    elements.studentRisk.value = assessment.level;
    elements.studentAccountingStatus.value = student.accountingStatus;
    elements.studentFamilyStatus.value = student.familyStatus;
    elements.studentHealthStatus.value = student.healthStatus;
    elements.studentRegistrationType.value = student.registrationType;
    elements.studentOrphanStatus.value = student.orphanStatus;
    elements.studentRemarks2526.value = student.remarks2526;
    elements.studentAddress.value = student.address;
    elements.studentNote.value = student.note;
    elements.studentCustomInfo.value = student.customInfo;
  } else {
    elements.studentName.value = "";
    elements.studentGroup.value = ui.activeGroup === GROUP_ALL ? DEFAULT_GROUP : ui.activeGroup;
    elements.studentCurator.value = state.profile.curatorName;
    elements.studentPhone.value = "";
    elements.studentParentContact.value = "";
    elements.studentEmail.value = "";
    elements.studentBirthDate.value = "";
    elements.studentFileNumber.value = "";
    elements.studentFileStatus.value = "open";
    elements.studentStatus.value = "active";
    elements.studentRisk.value = "low";
    elements.studentAccountingStatus.value = "none";
    elements.studentFamilyStatus.value = "standard";
    elements.studentHealthStatus.value = "standard";
    elements.studentRegistrationType.value = "urban";
    elements.studentOrphanStatus.value = "none";
    elements.studentRemarks2526.value = "";
    elements.studentAddress.value = "";
    elements.studentNote.value = t("misc.personalFileCreated");
    elements.studentCustomInfo.value = "";
  }
  renderStudentFormSelectOptions();
  renderStudentModalTexts();
  updateStudentRiskPreview();
  openModal("studentModalOverlay");
}

function openEventModal(eventId = null) {
  if (!isCurator()) {
    return;
  }
  ui.editing.eventId = eventId;
  if (eventId) {
    const eventItem = state.events.find((item) => item.id === eventId);
    elements.eventTitle.value = eventItem.title;
    elements.eventGroup.value = eventItem.group === EVENT_GROUP_ALL ? t("group.all") : eventItem.group;
    elements.eventCategory.value = eventItem.category;
    elements.eventDate.value = eventItem.date;
    elements.eventStatus.value = eventItem.status;
    elements.eventOwner.value = eventItem.owner;
    elements.eventParticipants.value = eventItem.participants;
    elements.eventDescription.value = eventItem.description;
  } else {
    elements.eventTitle.value = "";
    elements.eventGroup.value = ui.activeGroup === GROUP_ALL ? DEFAULT_GROUP : ui.activeGroup;
    elements.eventCategory.value = "culture";
    elements.eventDate.value = today();
    elements.eventStatus.value = "planned";
    elements.eventOwner.value = state.profile.curatorName;
    elements.eventParticipants.value = 0;
    elements.eventDescription.value = "";
  }
  renderEventFormSelectOptions();
  renderEventModalTexts();
  openModal("eventModalOverlay");
}

function openModal(id) {
  document.getElementById(id).classList.add("open");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
  if (id === "entryModalOverlay") {
    ui.editing.entryId = null;
  }
  if (id === "studentModalOverlay") {
    ui.editing.studentId = null;
  }
  if (id === "eventModalOverlay") {
    ui.editing.eventId = null;
  }
  if (id === "adminAccountModalOverlay") {
    ui.editing.accountId = null;
  }
}

function handleEntrySubmit(event) {
  event.preventDefault();
  const studentId = elements.entryStudent.value;
  const category = elements.entryCategory.value;
  const description = elements.entryDescription.value.trim();
  const date = elements.entryDate.value;
  if (!studentId || !category || !description || !date) {
    showToast(t("toast.required"));
    return;
  }
  let points = Number(elements.entryPoints.value || 0);
  if (ui.selectedEntryType === "achievement" && points < 0) {
    points = Math.abs(points);
  }
  if (ui.selectedEntryType === "violation" && points > 0) {
    points = -points;
  }
  const payload = {
    id: ui.editing.entryId || uid("entry"),
    studentId,
    eventId: elements.entryEvent.value,
    type: ui.selectedEntryType,
    category,
    description,
    measure: elements.entryMeasure.value.trim(),
    points,
    date,
  };
  if (ui.editing.entryId) {
    state.entries = state.entries.map((entry) => (entry.id === ui.editing.entryId ? payload : entry));
  } else {
    state.entries.push(payload);
  }
  persist();
  closeModal("entryModalOverlay");
  renderAll();
  showToast(t("toast.savedEntry"));
}

function handleStudentSubmit(event) {
  event.preventDefault();
  const name = elements.studentName.value.trim();
  const group = elements.studentGroup.value.trim();
  const curator = elements.studentCurator.value.trim();
  if (!name || !group || !curator) {
    showToast(t("toast.required"));
    return;
  }
  const draftStudent = normalizeStudent({
    id: ui.editing.studentId || uid("student"),
    name,
    group,
    curator,
    phone: elements.studentPhone.value.trim(),
    parentContact: elements.studentParentContact.value.trim(),
    email: elements.studentEmail.value.trim(),
    birthDate: elements.studentBirthDate.value,
    fileNumber: elements.studentFileNumber.value.trim(),
    fileStatus: elements.studentFileStatus.value,
    personalFileName: elements.studentFileNumber.value.trim(),
    address: elements.studentAddress.value.trim(),
    status: elements.studentStatus.value,
    note: elements.studentNote.value.trim(),
    accountingStatus: elements.studentAccountingStatus.value,
    remarks2526: elements.studentRemarks2526.value.trim(),
    familyStatus: elements.studentFamilyStatus.value,
    healthStatus: elements.studentHealthStatus.value,
    registrationType: elements.studentRegistrationType.value,
    orphanStatus: elements.studentOrphanStatus.value,
    customInfo: elements.studentCustomInfo.value.trim(),
  });
  const payload = normalizeStudent({
    ...draftStudent,
    risk: getStudentRiskAssessment(draftStudent).level,
  });
  if (ui.editing.studentId) {
    state.students = state.students.map((student) => (student.id === ui.editing.studentId ? payload : student));
  } else {
    state.students.push(payload);
  }
  persist();
  closeModal("studentModalOverlay");
  renderAll();
  showToast(t("toast.savedStudent"));
}

function handleEventSubmit(event) {
  event.preventDefault();
  const title = elements.eventTitle.value.trim();
  const group = normalizeGroupValue(elements.eventGroup.value.trim());
  if (!title || !elements.eventDate.value || !elements.eventOwner.value.trim()) {
    showToast(t("toast.required"));
    return;
  }
  const payload = normalizeEvent({
    id: ui.editing.eventId || uid("event"),
    title,
    group,
    category: elements.eventCategory.value,
    date: elements.eventDate.value,
    owner: elements.eventOwner.value.trim(),
    status: elements.eventStatus.value,
    participants: Number(elements.eventParticipants.value || 0),
    description: elements.eventDescription.value.trim(),
  });
  if (ui.editing.eventId) {
    state.events = state.events.map((eventItem) => (eventItem.id === ui.editing.eventId ? payload : eventItem));
  } else {
    state.events.push(payload);
  }
  persist();
  closeModal("eventModalOverlay");
  renderAll();
  showToast(t("toast.savedEvent"));
}

function handleProfileSubmit(event) {
  event.preventDefault();
  const form = new FormData(elements.profileForm);
  state.profile = {
    collegeName: String(form.get("collegeName") || "").trim(),
    curatorName: String(form.get("curatorName") || "").trim(),
    curatorRole: String(form.get("curatorRole") || "").trim(),
    semester: String(form.get("semester") || "").trim(),
    reportNote: String(form.get("reportNote") || "").trim(),
  };
  persist();
  renderAll();
  showToast(t("toast.savedProfile"));
}

function handleJournalTableAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button || !isCurator()) {
    return;
  }
  const { action, id } = button.dataset;
  if (action === "edit-entry") {
    openEntryModal(id);
  } else if (action === "delete-entry") {
    deleteEntry(id);
  }
}

function handleStudentTableAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) {
    return;
  }
  const { action, id } = button.dataset;
  if (action === "ai-student" && canUseAiInsights()) {
    analyzeStudentWithAi(id);
    return;
  }
  if (!isCurator()) {
    return;
  }
  if (action === "edit-student") {
    openStudentModal(id);
  } else if (action === "delete-student") {
    deleteStudent(id);
  }
}

function handleEventCardAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button || !isCurator()) {
    return;
  }
  const { action, id } = button.dataset;
  if (action === "edit-event") {
    openEventModal(id);
  } else if (action === "delete-event") {
    deleteEvent(id);
  } else if (action === "entry-from-event") {
    openEntryModal(null, id);
  }
}

function handleSettingsAccountAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) {
    return;
  }

  const { action } = button.dataset;
  if (action === "open-admin" && isAdmin()) {
    ui.activeView = "admin";
    refreshAdminPanel({ silent: true });
    renderAll();
  }
}

async function analyzeStudentWithAi(id) {
  const student = state.students.find((item) => item.id === id);
  if (!student) {
    showToast(t("toast.noStudents"));
    return;
  }

  elements.aiModalTitle.textContent = t("modal.ai.title");
  elements.aiStudentName.textContent = `${student.name} · ${student.group}`;
  elements.aiAnalysisBody.textContent = t("modal.ai.loading");
  openModal("aiModalOverlay");

  try {
    const response = await apiRequest("/api/ai/student-summary", {
      method: "POST",
      headers: {
        "X-Account-Id": state.session.accountId || getStoredSessionAccountId(),
      },
      body: {
        studentId: id,
      },
    });
    elements.aiAnalysisBody.innerHTML = markdownToHtml(response.analysis) || t("modal.ai.placeholder");
    showToast(t("toast.aiReady"));
  } catch (error) {
    console.error(error);
    elements.aiAnalysisBody.textContent = error.message || t("modal.ai.placeholder");
    showToast(error.message || t("modal.ai.placeholder"));
  }
}

async function generateAiGroupReport() {
  if (!canUseAiInsights()) {
    showToast(t("toast.noAccount"));
    return;
  }

  const scopeStudents = getScopeStudents();
  if (!scopeStudents.length) {
    showToast(t("toast.noStudents"));
    return;
  }

  const actorId = state.session.accountId || getStoredSessionAccountId();
  if (!actorId) {
    showToast(t("toast.noAccount"));
    return;
  }

  const requestedScopeKey = getCurrentReportScopeKey();
  const requestedScopeLabel = getCurrentReportScopeLabel();

  aiGroupReportState = {
    ...createAiGroupReportState(),
    loading: true,
    scopeKey: requestedScopeKey,
    scopeLabel: requestedScopeLabel,
  };
  renderReports();

  try {
    const response = await apiRequest("/api/ai/group-report", {
      method: "POST",
      headers: {
        "X-Account-Id": actorId,
      },
      body: {
        group: requestedScopeKey,
      },
    });

    aiGroupReportState = {
      loading: false,
      scopeKey: response.scope?.key || requestedScopeKey,
      scopeLabel: response.scope?.label || requestedScopeLabel,
      analysis: response.analysis || "",
      model: response.model || "AI",
      generatedAt: response.generatedAt || today(),
      error: "",
    };
    renderReports();
    showToast(t("toast.aiGroupReady"));
  } catch (error) {
    console.error(error);
    aiGroupReportState = {
      ...createAiGroupReportState(),
      scopeKey: requestedScopeKey,
      scopeLabel: requestedScopeLabel,
      error: error.message || t("report.aiPlaceholder"),
    };
    renderReports();
    showToast(aiGroupReportState.error);
  }
}

function markdownToHtml(text) {
  if (!text) return "";
  // Split into blocks separated by blank lines
  const blocks = text.split(/\n\s*\n/);
  const out = [];
  for (const block of blocks) {
    const lines = block.trim().split("\n");
    const items = [];
    let hasBullets = false;
    for (const raw of lines) {
      // escape HTML
      let line = raw.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
      // **bold**
      line = line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      const trimmed = line.trim();
      if (trimmed === "") continue;
      // Section heading: line that is just **text** (with optional colon)
      if (/^<strong>[^<]+<\/strong>:?\s*$/.test(trimmed)) {
        items.push({ type: "heading", html: trimmed });
      } else if (/^[-•*]\s/.test(raw.trimStart())) {
        hasBullets = true;
        items.push({ type: "li", html: line.replace(/^[\s]*[-•*]\s/, "") });
      } else {
        items.push({ type: "p", html: line });
      }
    }
    // Render block
    const headings = items.filter(i=>i.type==="heading");
    const rest = items.filter(i=>i.type!=="heading");
    for (const h of headings) out.push(`<p class="ai-heading">${h.html}</p>`);
    if (hasBullets) {
      const lis = rest.filter(i=>i.type==="li").map(i=>`<li>${i.html}</li>`).join("");
      const ps  = rest.filter(i=>i.type==="p").map(i=>`<p>${i.html}</p>`).join("");
      if (ps)  out.push(ps);
      if (lis) out.push(`<ul>${lis}</ul>`);
    } else {
      out.push(...rest.map(i=>`<p>${i.html}</p>`));
    }
  }
  return out.join("\n");
}


// ═══════════════════════════════════════════════════════
// ПЛАН НА УЧЕБНЫЙ ГОД
// ═══════════════════════════════════════════════════════
function renderYearPlan(containerId = "yearPlanContainer") {
  const container = document.getElementById(containerId);
  if (!container) return;

  const role = currentAccount()?.role;
  const canEdit = role === "curator";
  const canView = canEdit || role === "student" || role === "college_admin";
  if (!canView) { container.innerHTML = ""; return; }

  const account = currentAccount();
  const linkedStudent = role === "student" ? getLinkedStudent(account) : null;
  const planGroup = role === "curator"
    ? account?.group
    : role === "student" ? linkedStudent?.group : ui.activeGroup;
  const workspacePlan = state.groupWorkspaces?.[planGroup]?.yearPlan;
  const plan = (Array.isArray(workspacePlan) && workspacePlan.length)
    ? workspacePlan
    : (Array.isArray(state.yearPlan) && state.yearPlan.length) ? state.yearPlan : defaultYearPlan();
  if (canEdit) {
    state.groupWorkspaces = state.groupWorkspaces && typeof state.groupWorkspaces === "object" ? state.groupWorkspaces : {};
    state.groupWorkspaces[planGroup] = normalizeGroupWorkspace(state.groupWorkspaces[planGroup] || {}, planGroup, {
      profile: state.profile,
      yearPlan: plan,
      materials: [],
    });
    if (!Array.isArray(state.groupWorkspaces[planGroup].yearPlan) || !state.groupWorkspaces[planGroup].yearPlan.length) {
      state.groupWorkspaces[planGroup].yearPlan = plan.map((month) => ({ ...month }));
    }
    state.yearPlan = state.groupWorkspaces[planGroup].yearPlan.map((month) => ({ ...month }));
  }

  const editablePlan = canEdit ? state.groupWorkspaces[planGroup].yearPlan : plan;

  const months = editablePlan.map((row, i) => `
    <div class="yp-row ${row.done ? "yp-row--done" : ""}">
      <div class="yp-month-col">
        ${canEdit
          ? `<label class="yp-done-wrap">
               <input type="checkbox" class="yp-cb" data-idx="${i}" ${row.done ? "checked" : ""}>
               <span class="yp-month-name">${escapeHtml(row.month)}</span>
             </label>`
          : `<div class="yp-month-name ${row.done ? "yp-done-badge" : ""}">${escapeHtml(row.month)}${row.done ? ' <span class="yp-check">✓</span>' : ""}</div>`
        }
      </div>
      <div class="yp-cell">
        <div class="yp-label">Цели</div>
        ${canEdit
          ? `<textarea class="yp-ta" data-idx="${i}" data-field="goals" rows="3" placeholder="Цели на месяц…">${escapeHtml(row.goals)}</textarea>`
          : `<div class="yp-text">${escapeHtml(row.goals) || '<span class="yp-empty">—</span>'}</div>`
        }
      </div>
      <div class="yp-cell">
        <div class="yp-label">Задачи / мероприятия</div>
        ${canEdit
          ? `<textarea class="yp-ta" data-idx="${i}" data-field="tasks" rows="3" placeholder="Мероприятия…">${escapeHtml(row.tasks)}</textarea>`
          : `<div class="yp-text">${escapeHtml(row.tasks) || '<span class="yp-empty">—</span>'}</div>`
        }
      </div>
      <div class="yp-cell">
        <div class="yp-label">Результат</div>
        ${canEdit
          ? `<textarea class="yp-ta" data-idx="${i}" data-field="result" rows="3" placeholder="Итог…">${escapeHtml(row.result)}</textarea>`
          : `<div class="yp-text">${escapeHtml(row.result) || '<span class="yp-empty">—</span>'}</div>`
        }
      </div>
    </div>
  `).join("");

  container.innerHTML = `
    <div class="yp-wrap">
      ${canEdit ? "" : '<p class="yp-readonly-note">📋 Этот план формирует куратор. Ниже — задачи и мероприятия группы на учебный год.</p>'}
      <div class="yp-grid">${months}</div>
      ${canEdit ? `
        <div class="yp-footer">
          <button class="btn btn-primary" data-year-plan-save type="button">💾 Сохранить план</button>
          <span class="yp-status" data-year-plan-status></span>
        </div>` : ""}
    </div>
  `;

  if (canEdit) {
    container.querySelectorAll(".yp-cb").forEach(cb => {
      cb.addEventListener("change", () => {
        const idx = Number(cb.dataset.idx);
        editablePlan[idx].done = cb.checked;
        cb.closest(".yp-row").classList.toggle("yp-row--done", cb.checked);
      });
    });
    container.querySelector("[data-year-plan-save]")?.addEventListener("click", () => {
      container.querySelectorAll(".yp-ta").forEach(ta => {
        editablePlan[Number(ta.dataset.idx)][ta.dataset.field] = ta.value;
      });
      container.querySelectorAll(".yp-cb").forEach(cb => {
        editablePlan[Number(cb.dataset.idx)].done = cb.checked;
      });
      state.groupWorkspaces[planGroup].yearPlan = editablePlan.map((month) => ({ ...month }));
      state.yearPlan = editablePlan.map((month) => ({ ...month }));
      const status = container.querySelector("[data-year-plan-status]");
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      saveStateToServer(state).then(() => {
        if (status) { status.textContent = "✓ Сохранено"; setTimeout(()=>{ status.textContent=""; }, 2500); }
      }).catch(() => {
        if (status) status.textContent = "⚠ Ошибка сохранения";
      });
    });
  }
}

function deleteEntry(id) {
  if (!window.confirm(t("confirm.deleteEntry"))) {
    return;
  }
  state.entries = state.entries.filter((entry) => entry.id !== id);
  persist();
  renderAll();
  showToast(t("toast.deletedEntry"));
}

async function deleteStudent(id) {
  if (!window.confirm(t("confirm.deleteStudent"))) {
    return;
  }

  const currentAccountId = state.session.accountId || getStoredSessionAccountId();
  try {
    const response = await apiRequest(`/api/students/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: {
        "X-Account-Id": currentAccountId,
      },
    });

    state = normalizeState(response.state);
    state.session.accountId = resolveSessionAccountId(state, currentAccountId);
    saveSessionAccountId(state.session.accountId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    renderAll();
    showToast(t("toast.deletedStudent"));
  } catch (error) {
    console.error(error);
    showToast(error.message || t("toast.linkedStudent"));
  }
}

function deleteEvent(id) {
  if (!window.confirm(t("confirm.deleteEvent"))) {
    return;
  }
  state.events = state.events.filter((eventItem) => eventItem.id !== id);
  state.entries = state.entries.map((entry) => (entry.eventId === id ? { ...entry, eventId: "" } : entry));
  persist();
  renderAll();
  showToast(t("toast.deletedEvent"));
}

function handlePageClick(event) {
  const button = event.target.closest("[data-page]");
  if (!button) {
    return;
  }
  const view = button.dataset.view;
  const page = Number(button.dataset.page);
  ui.pages[view] = page;
  if (view === "journal") {
    renderJournal();
  } else if (view === "students") {
    renderStudents();
  } else if (view === "events") {
    renderEvents();
  }
}

function renderPagination(infoEl, buttonsEl, total, page, pageSize, view) {
  if (!total) {
    infoEl.textContent = t("page.infoEmpty");
    buttonsEl.innerHTML = "";
    return;
  }
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  infoEl.textContent = t("page.info", { from, to, total });
  const buttons = [];
  buttons.push(pageButton(view, Math.max(1, page - 1), "‹", page === 1));
  for (let index = 1; index <= totalPages; index += 1) {
    buttons.push(pageButton(view, index, String(index), false, index === page));
  }
  buttons.push(pageButton(view, Math.min(totalPages, page + 1), "›", page === totalPages));
  buttonsEl.innerHTML = buttons.join("");
}

function pageButton(view, page, label, disabled, active = false) {
  return `
    <button
      class="page-btn ${active ? "active" : ""}"
      type="button"
      data-page="${page}"
      data-view="${escapeHtml(view)}"
      ${disabled ? "disabled" : ""}
    >
      ${escapeHtml(label)}
    </button>
  `;
}

function paginate(items, page, pageSize) {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

function clampPage(page, totalItems, pageSize) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  return Math.min(Math.max(page, 1), totalPages);
}

function getFilteredEntries() {
  const search = ui.filters.journalSearch.toLowerCase();
  return getScopeEntries()
    .filter((entry) => {
      const student = state.students.find((item) => item.id === entry.studentId);
      const eventItem = state.events.find((item) => item.id === entry.eventId);
      const matchesType = ui.filters.journalType === "all" || entry.type === ui.filters.journalType;
      const matchesCategory = ui.filters.journalCategory === "all" || entry.category === ui.filters.journalCategory;
      const haystack = [student?.name, student?.group, enumLabel("entryCategory", entry.category), entry.description, entry.measure, eventItem?.title]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return matchesType && matchesCategory && (!search || haystack.includes(search));
    })
    .sort((left, right) => parseDateInput(right.date) - parseDateInput(left.date));
}

function getFilteredStudents() {
  const search = ui.filters.studentSearch.toLowerCase();
  return getScopeStudents()
    .filter((student) => {
      const assessment = getStudentRiskAssessment(student);
      const matchesStatus = ui.filters.studentStatus === "all" || student.status === ui.filters.studentStatus;
      const matchesRisk = ui.filters.studentRisk === "all" || assessment.level === ui.filters.studentRisk;
      const matchesAccounting = ui.filters.studentAccounting === "all" || student.accountingStatus === ui.filters.studentAccounting;
      const matchesRemark = ui.filters.studentRemark === "all" || getRemarkStatus(student) === ui.filters.studentRemark;
      const matchesHealth = ui.filters.studentHealth === "all" || student.healthStatus === ui.filters.studentHealth;
      const matchesRegistration = ui.filters.studentRegistration === "all" || student.registrationType === ui.filters.studentRegistration;
      const matchesOrphan = ui.filters.studentOrphan === "all" || student.orphanStatus === ui.filters.studentOrphan;
      const haystack = [
        student.name,
        student.group,
        student.curator,
        student.phone,
        student.email,
        student.fileNumber,
        student.personalFileName,
        student.remarks2526,
        student.customInfo,
        enumLabel("accountingStatus", student.accountingStatus),
        enumLabel("familyStatus", student.familyStatus),
        enumLabel("healthStatus", student.healthStatus),
        enumLabel("registrationType", student.registrationType),
        enumLabel("orphanStatus", student.orphanStatus),
        ...assessment.reasons,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return matchesStatus
        && matchesRisk
        && matchesAccounting
        && matchesRemark
        && matchesHealth
        && matchesRegistration
        && matchesOrphan
        && (!search || haystack.includes(search));
    })
    .sort((left, right) => left.name.localeCompare(right.name, "ru"));
}

function getFilteredEvents() {
  const search = ui.filters.eventSearch.toLowerCase();
  return getScopeEvents()
    .filter((eventItem) => {
      const matchesStatus = ui.filters.eventStatus === "all" || eventItem.status === ui.filters.eventStatus;
      const matchesCategory = ui.filters.eventCategory === "all" || eventItem.category === ui.filters.eventCategory;
      const haystack = [eventItem.title, eventItem.owner, eventItem.description, displayGroup(eventItem.group)]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return matchesStatus && matchesCategory && (!search || haystack.includes(search));
    })
    .sort((left, right) => parseDateInput(left.date) - parseDateInput(right.date));
}

function getScopeStudents() {
  const account = currentAccount();
  if (!account) {
    return [];
  }
  if (account.role === "student") {
    const linked = getLinkedStudent(account);
    return linked ? [linked] : [];
  }
  return state.students.filter((student) => ui.activeGroup === GROUP_ALL || student.group === ui.activeGroup);
}

function getScopeEntries() {
  const account = currentAccount();
  if (!account) {
    return [];
  }
  if (account.role === "student") {
    return state.entries.filter((entry) => entry.studentId === account.linkedStudentId);
  }
  return state.entries.filter((entry) => {
    const student = state.students.find((item) => item.id === entry.studentId);
    return ui.activeGroup === GROUP_ALL || student?.group === ui.activeGroup;
  });
}

function getScopeEvents() {
  const account = currentAccount();
  if (!account) {
    return [];
  }
  if (account.role === "student") {
    const group = getLinkedStudent(account)?.group;
    return state.events.filter((eventItem) => eventItem.group === EVENT_GROUP_ALL || eventItem.group === group);
  }
  return state.events.filter((eventItem) => {
    if (ui.activeGroup === GROUP_ALL) {
      return true;
    }
    return eventItem.group === EVENT_GROUP_ALL || eventItem.group === ui.activeGroup;
  });
}

function getAllGroups() {
  const groups = [
    DEFAULT_GROUP,
    ...state.students.map((student) => student.group),
    ...state.events.map((eventItem) => eventItem.group),
    ...state.accounts.map((account) => account.group),
    ...Object.keys(state.groupWorkspaces || {}),
  ]
    .map((group) => String(group || "").trim())
    .filter((group) => group && group !== GROUP_ALL && group !== EVENT_GROUP_ALL);
  return [...new Set(groups)].sort((left, right) => left.localeCompare(right, "ru"));
}

function displayGroup(group) {
  return group === GROUP_ALL || group === EVENT_GROUP_ALL ? t("group.all") : group;
}

function getStudentBalance(studentId) {
  return state.entries
    .filter((entry) => entry.studentId === studentId)
    .reduce((sum, entry) => sum + entry.points, 0);
}

function getBalanceConclusion(balance) {
  const value = Number(balance || 0);
  if (value >= 20) {
    return { key: "reward", label: t("balance.reward"), tone: "active" };
  }
  if (value >= 5) {
    return { key: "positive", label: t("balance.positive"), tone: "info" };
  }
  if (value >= -4) {
    return { key: "stable", label: t("balance.stable"), tone: "info" };
  }
  if (value >= -14) {
    return { key: "talk", label: t("balance.talk"), tone: "warn" };
  }
  return { key: "plan", label: t("balance.plan"), tone: "danger" };
}

function getRemarkStatus(student) {
  return String(student?.remarks2526 || "").trim() ? "has" : "none";
}

function renderStudentSocialSummary(student) {
  const chips = [];
  if (student.accountingStatus !== "none") {
    chips.push(enumLabel("accountingStatus", student.accountingStatus));
  }
  if (getRemarkStatus(student) === "has") {
    chips.push(enumLabel("remarkStatus", "has"));
  }
  if (student.familyStatus === "large") {
    chips.push(enumLabel("familyStatus", student.familyStatus));
  }
  if (student.healthStatus === "disability") {
    chips.push(enumLabel("healthStatus", student.healthStatus));
  }
  if (student.registrationType === "nonresident") {
    chips.push(enumLabel("registrationType", student.registrationType));
  }
  if (student.orphanStatus !== "none") {
    chips.push(enumLabel("orphanStatus", student.orphanStatus));
  }
  const visibleChips = chips.filter(Boolean);
  const hiddenCount = Math.max(0, visibleChips.length - 2);
  return [
    ...visibleChips.slice(0, 2),
    hiddenCount ? `+${hiddenCount}` : "",
  ]
    .filter(Boolean)
    .map((label) => `<span class="mini-chip">${escapeHtml(label)}</span>`)
    .join("");
}

function getGroupBalanceSeries() {
  const groups = ui.activeGroup === GROUP_ALL ? getAllGroups() : [ui.activeGroup];
  return groups.map((group) => ({
    label: group,
    value: state.entries
      .filter((entry) => state.students.find((student) => student.id === entry.studentId)?.group === group)
      .reduce((sum, entry) => sum + entry.points, 0),
  }));
}

function getCategorySeries() {
  const counts = {};
  getScopeEntries().forEach((entry) => {
    counts[entry.category] = (counts[entry.category] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([label, value]) => ({ label: enumLabel("entryCategory", label), value }))
    .sort((left, right) => right.value - left.value);
}

function getCuratorSeries() {
  const counts = {};
  getScopeStudents().forEach((student) => {
    counts[student.curator] = (counts[student.curator] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([label, value]) => ({ label, value }))
    .sort((left, right) => right.value - left.value);
}

function getMonthlySeries() {
  const counts = {};
  getScopeEntries().forEach((entry) => {
    const locale = getLanguage() === "kz" ? "kk-KZ" : getLanguage() === "en" ? "en-US" : "ru-RU";
    const label = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(parseDateInput(entry.date));
    counts[label] = (counts[label] || 0) + 1;
  });
  return Object.entries(counts).map(([label, value]) => ({ label, value }));
}

function exportJournalCsv() {
  const rows = getFilteredEntries().map((entry) => {
    const student = state.students.find((item) => item.id === entry.studentId);
    const eventItem = state.events.find((item) => item.id === entry.eventId);
    return [
      student?.name || "",
      student?.group || "",
      enumLabel("entryType", entry.type),
      enumLabel("entryCategory", entry.category),
      entry.description,
      entry.measure,
      entry.points,
      entry.date,
      eventItem?.title || "",
    ];
  });
  const header = [
    t("table.student"),
    t("table.group"),
    t("table.type"),
    t("table.category"),
    t("table.description"),
    t("label.entryMeasure"),
    t("table.points"),
    t("table.date"),
    t("table.event"),
  ];
  downloadCsv([header, ...rows], `scm-journal-${today()}.csv`);
}

function exportStudentsCsv() {
  const rows = getStudentsWithRiskData(getFilteredStudents()).map((student) => {
    return [
      student.name,
      student.group,
      student.curator,
      student.phone,
      student.parentContact,
      student.email,
      student.birthDate,
      student.fileNumber,
      enumLabel("fileStatus", student.fileStatus),
      student.personalFileName,
      enumLabel("studentStatus", student.status),
      enumLabel("risk", student.riskAssessment.level),
      enumLabel("accountingStatus", student.accountingStatus),
      student.remarks2526,
      enumLabel("familyStatus", student.familyStatus),
      enumLabel("healthStatus", student.healthStatus),
      enumLabel("registrationType", student.registrationType),
      enumLabel("orphanStatus", student.orphanStatus),
      student.address,
      student.note,
      student.customInfo,
    ];
  });
  const header = [
    t("table.student"),
    t("table.group"),
    t("table.curator"),
    t("label.studentPhone"),
    t("label.studentParent"),
    t("label.studentEmail"),
    t("label.studentBirthDate"),
    t("label.studentFileNumber"),
    t("label.studentFileStatus"),
    t("label.personalFile"),
    t("label.studentStatus"),
    t("label.studentRisk"),
    t("label.studentAccountingStatus"),
    t("label.studentRemarks2526"),
    t("label.studentFamilyStatus"),
    t("label.studentHealthStatus"),
    t("label.studentRegistrationType"),
    t("label.studentOrphanStatus"),
    t("label.studentAddress"),
    t("label.studentNote"),
    t("label.studentCustomInfo"),
  ];
  downloadCsv([header, ...rows], `scm-students-${today()}.csv`);
}

function exportEventsCsv() {
  const rows = getFilteredEvents().map((eventItem) => [
    eventItem.title,
    displayGroup(eventItem.group),
    enumLabel("eventCategory", eventItem.category),
    formatDate(eventItem.date),
    enumLabel("eventStatus", eventItem.status),
    eventItem.owner,
    eventItem.participants,
    eventItem.description,
  ]);
  const header = [
    t("label.eventTitle"),
    t("table.group"),
    t("table.category"),
    t("table.date"),
    t("table.status"),
    t("label.eventOwner"),
    t("misc.participants"),
    t("table.description"),
  ];
  downloadCsv([header, ...rows], `scm-events-${today()}.csv`);
}

function downloadCsv(rows, filename) {
  const csv = `\uFEFF${rows.map((row) => row.map(csvCell).join(";")).join("\r\n")}`;
  downloadBlob(new Blob([csv], { type: "text/csv;charset=utf-8;" }), filename);
}

function exportJson() {
  const payload = {
    preferences: state.preferences,
    profile: state.profile,
    students: state.students,
    events: state.events,
    entries: state.entries,
  };
  downloadBlob(
    new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }),
    `scm-backup-${today()}.json`,
  );
}

function handleImportFile(event) {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }
  file.text()
    .then((text) => {
      const parsed = JSON.parse(text);
      const currentAccountId = state.session.accountId;
      state = normalizeState(parsed);
      state.session.accountId = resolveSessionAccountId(state, currentAccountId);
      persist();
      renderAll();
      showToast(t("toast.imported"));
    })
    .catch(() => {
      showToast(t("toast.required"));
    })
    .finally(() => {
      event.target.value = "";
    });
}

function restoreDemoData() {
  if (!window.confirm(t("confirm.restoreDemo"))) {
    return;
  }
  const current = currentAccount();
  const actorId = current?.id || getStoredSessionAccountId();

  apiRequest("/api/reset-demo", {
    method: "POST",
    headers: {
      "X-Account-Id": actorId,
    },
  })
    .then((response) => {
      state = normalizeState(response.state);
      state.session.accountId = resolveSessionAccountId(state, actorId);
      saveSessionAccountId(state.session.accountId);
      resetAiGroupReportState();
      renderAll();
      showToast(t("toast.restored"));
    })
    .catch((error) => {
      console.error(error);
      showToast("Не удалось восстановить демо-данные на сервере");
    });
}

function clearLocalChanges() {
  if (!window.confirm(t("confirm.clearStorage"))) {
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
  saveSessionAccountId("");

  loadState()
    .then((loadedState) => {
      state = loadedState;
      resetAiGroupReportState();
      renderAll();
      showToast(t("toast.cleared"));
    })
    .catch((error) => {
      console.error(error);
      showToast("Не удалось повторно загрузить данные с сервера");
    });
}

function downloadReportTxt() {
  downloadBlob(
    new Blob([`\uFEFF${buildReportText()}`], { type: "text/plain;charset=utf-8;" }),
    `scm-report-${today()}.txt`,
  );
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function applySidebarLayout() {
  const collapsed = localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === "1";
  document.body.classList.toggle("sidebar-collapsed", collapsed);
  updateSidebarToggleButton(collapsed);
}

function toggleSidebarCollapse() {
  const collapsed = !document.body.classList.contains("sidebar-collapsed");
  document.body.classList.toggle("sidebar-collapsed", collapsed);
  localStorage.setItem(SIDEBAR_COLLAPSED_KEY, collapsed ? "1" : "0");
  updateSidebarToggleButton(collapsed);
}

function updateSidebarToggleButton(collapsed) {
  if (!elements.sidebarToggle) {
    return;
  }
  elements.sidebarToggle.textContent = collapsed ? "›" : "‹";
  elements.sidebarToggle.setAttribute(
    "aria-label",
    collapsed ? "Развернуть меню" : "Свернуть меню",
  );
  elements.sidebarToggle.title = collapsed ? "Развернуть меню" : "Свернуть меню";
}

function openSidebar() {
  elements.sidebar.classList.add("open");
  elements.sidebarBackdrop.classList.add("open");
  document.body.classList.add("sidebar-open");
}

function closeSidebar() {
  elements.sidebar.classList.remove("open");
  elements.sidebarBackdrop.classList.remove("open");
  document.body.classList.remove("sidebar-open");
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 2600);
}

const OPERATIONAL_TEXT = {
  ru: {
    groupAttendance: "Посещаемость по группам",
    groupAttendanceText: "Доля присутствий по заполненным учебным дням.",
    attendanceStructure: "Структура посещаемости",
    attendanceStructureText: "Количество присутствий и пропусков.",
    prevention: "Профилактическое сопровождение",
    preventionText: "Активные и завершенные профилактические ситуации.",
    monthlyAttendance: "Посещаемость по месяцам",
    monthlyAttendanceText: "Динамика посещаемости с сентября по май.",
    leaders: "Лучшие показатели посещаемости",
    leadersText: "Обучающиеся с наиболее стабильным присутствием.",
    overview: "Сводка посещаемости",
    overviewText: "Ключевые показатели текущего среза.",
    attention: "Требуют внимания",
    attentionText: "Пропуски и активное профилактическое сопровождение.",
    attendance: "Посещаемость",
    present: "Присутствий",
    absent: "Пропусков",
    filled: "Заполнено отметок",
    activePrevention: "На сопровождении",
    resolvedPrevention: "Завершено сопровождений",
    perfectAttendance: "Без пропусков",
    completedEvents: "Завершенных мероприятий",
    noAttention: "Обучающихся с тревожными показателями не выявлено.",
    reportAttendance: "Отчет по посещаемости и воспитательному сопровождению",
  },
  kz: {
    groupAttendance: "Топтар бойынша қатысу",
    groupAttendanceText: "Толтырылған оқу күндері бойынша қатысу үлесі.",
    attendanceStructure: "Қатысу құрылымы",
    attendanceStructureText: "Қатысу және босату саны.",
    prevention: "Профилактикалық сүйемелдеу",
    preventionText: "Белсенді және аяқталған профилактикалық жағдайлар.",
    monthlyAttendance: "Айлар бойынша қатысу",
    monthlyAttendanceText: "Қыркүйектен мамырға дейінгі қатысу динамикасы.",
    leaders: "Үздік қатысу көрсеткіштері",
    leadersText: "Сабаққа тұрақты қатысатын білім алушылар.",
    overview: "Қатысу қорытындысы",
    overviewText: "Ағымдағы кесіндінің негізгі көрсеткіштері.",
    attention: "Назар аударуды қажет етеді",
    attentionText: "Сабақ босату және белсенді профилактикалық сүйемелдеу.",
    attendance: "Қатысу",
    present: "Қатысқан күндер",
    absent: "Босатулар",
    filled: "Толтырылған белгілер",
    activePrevention: "Сүйемелдеуде",
    resolvedPrevention: "Аяқталған сүйемелдеу",
    perfectAttendance: "Босатусыз",
    completedEvents: "Аяқталған іс-шаралар",
    noAttention: "Алаңдататын көрсеткіштері бар білім алушылар анықталмады.",
    reportAttendance: "Қатысу және тәрбие сүйемелдеуі туралы есеп",
  },
  en: {
    groupAttendance: "Attendance by group",
    groupAttendanceText: "Attendance rate across completed class days.",
    attendanceStructure: "Attendance structure",
    attendanceStructureText: "Present and absent marks.",
    prevention: "Preventive support",
    preventionText: "Active and resolved preventive cases.",
    monthlyAttendance: "Monthly attendance",
    monthlyAttendanceText: "Attendance trend from September through May.",
    leaders: "Best attendance",
    leadersText: "Students with the most consistent attendance.",
    overview: "Attendance overview",
    overviewText: "Key indicators for the current scope.",
    attention: "Needs attention",
    attentionText: "Absences and active preventive support.",
    attendance: "Attendance",
    present: "Present",
    absent: "Absent",
    filled: "Marks entered",
    activePrevention: "Under support",
    resolvedPrevention: "Resolved cases",
    perfectAttendance: "No absences",
    completedEvents: "Completed events",
    noAttention: "No students with concerning indicators were found.",
    reportAttendance: "Attendance and educational support report",
  },
};

function operationalText(key) {
  return OPERATIONAL_TEXT[getLanguage()]?.[key] || OPERATIONAL_TEXT.ru[key] || key;
}

function getOperationalScopeGroups() {
  if (ui.activeGroup === GROUP_ALL) return getAllGroups();
  return [ui.activeGroup || DEFAULT_GROUP];
}

function getAttendanceEntriesForStudent(studentId) {
  let present = 0;
  let absent = 0;
  getOperationalScopeGroups().forEach((group) => {
    const months = state.groupWorkspaces?.[group]?.curatorRecords?.attendance?.months || {};
    Object.entries(months).forEach(([monthKey, students]) => {
      if (monthKey === "2026-06") return;
      Object.values(students?.[studentId] || {}).forEach((value) => {
        const mark = String(value || "").trim().replace(/[−–—]/g, "-");
        if (mark.includes("+")) present += 1;
        if (mark.includes("-")) absent += 1;
      });
    });
  });
  const filled = present + absent;
  return { present, absent, filled, rate: filled ? Math.round((present / filled) * 100) : 0 };
}

function getOperationalPreventionItems() {
  return getOperationalScopeGroups().flatMap((group) => {
    const items = state.groupWorkspaces?.[group]?.curatorRecords?.prevention;
    return Array.isArray(items) ? items.map((item) => ({ ...item, group })) : [];
  });
}

function getOperationalStudentRows(students = getScopeStudents()) {
  const prevention = getOperationalPreventionItems();
  return students.map((student) => {
    const attendance = getAttendanceEntriesForStudent(student.id);
    const cases = prevention.filter((item) => item.studentId === student.id);
    return {
      ...student,
      attendance,
      activeCases: cases.filter((item) => item.status !== "resolved").length,
      resolvedCases: cases.filter((item) => item.status === "resolved").length,
    };
  });
}

function getOperationalOverview(students = getScopeStudents()) {
  const rows = getOperationalStudentRows(students);
  const prevention = getOperationalPreventionItems();
  const present = rows.reduce((sum, row) => sum + row.attendance.present, 0);
  const absent = rows.reduce((sum, row) => sum + row.attendance.absent, 0);
  const filled = present + absent;
  return {
    rows,
    prevention,
    present,
    absent,
    filled,
    rate: filled ? Math.round((present / filled) * 100) : 0,
    activePrevention: prevention.filter((item) => item.status !== "resolved").length,
    resolvedPrevention: prevention.filter((item) => item.status === "resolved").length,
    perfectAttendance: rows.filter((row) => row.attendance.filled > 0 && row.attendance.absent === 0).length,
  };
}

function getMonthlyAttendanceSeries() {
  const monthLabels = ["Сен", "Окт", "Ноя", "Дек", "Янв", "Фев", "Мар", "Апр", "Май"];
  const monthKeys = ["2025-09", "2025-10", "2025-11", "2025-12", "2026-01", "2026-02", "2026-03", "2026-04", "2026-05"];
  return monthKeys.map((key, index) => {
    let present = 0;
    let absent = 0;
    getOperationalScopeGroups().forEach((group) => {
      const students = state.groupWorkspaces?.[group]?.curatorRecords?.attendance?.months?.[key] || {};
      Object.values(students).forEach((days) => Object.values(days || {}).forEach((value) => {
        const mark = String(value || "").trim().replace(/[−–—]/g, "-");
        if (mark.includes("+")) present += 1;
        if (mark.includes("-")) absent += 1;
      }));
    });
    const filled = present + absent;
    return { label: monthLabels[index], value: filled ? Math.round((present / filled) * 100) : 0 };
  });
}

function renderStats() {
  elements.groupBalanceHeading.textContent = operationalText("groupAttendance");
  elements.groupBalanceText.textContent = operationalText("groupAttendanceText");
  elements.categoriesHeading.textContent = operationalText("attendanceStructure");
  elements.categoriesText.textContent = operationalText("attendanceStructureText");
  elements.curatorsHeading.textContent = operationalText("prevention");
  elements.curatorsText.textContent = operationalText("preventionText");
  elements.monthsHeading.textContent = operationalText("monthlyAttendance");
  elements.monthsText.textContent = operationalText("monthlyAttendanceText");
  elements.topStudentsHeading.textContent = operationalText("leaders");
  elements.topStudentsText.textContent = operationalText("leadersText");
  elements.riskOverviewHeading.textContent = operationalText("overview");
  elements.riskOverviewText.textContent = operationalText("overviewText");
  elements.attentionHeading.textContent = operationalText("attention");
  elements.attentionText.textContent = operationalText("attentionText");

  const students = getScopeStudents();
  const overview = getOperationalOverview(students);
  const completedEvents = getScopeEvents().filter((eventItem) => eventItem.status === "completed").length;
  elements.analyticsStats.innerHTML = [
    statCard(t("misc.studentsInScope"), students.length, displayGroup(ui.activeGroup), "blue"),
    statCard(operationalText("attendance"), `${overview.rate}%`, `${overview.filled} ${operationalText("filled").toLowerCase()}`, "green"),
    statCard(operationalText("absent"), overview.absent, operationalText("absent"), overview.absent ? "yellow" : "green"),
    statCard(operationalText("activePrevention"), overview.activePrevention, `${operationalText("completedEvents")}: ${completedEvents}`, overview.activePrevention ? "red" : "blue"),
  ].join("");

  const groupSeries = getOperationalScopeGroups().map((group) => {
    const groupStudents = state.students.filter((student) => student.group === group);
    const previousGroup = ui.activeGroup;
    ui.activeGroup = group;
    const value = getOperationalOverview(groupStudents).rate;
    ui.activeGroup = previousGroup;
    return { label: group, value };
  });
  renderBarChart(elements.groupChart, groupSeries, false);
  renderBarChart(elements.categoryChart, [
    { label: operationalText("present"), value: overview.present, variant: "positive" },
    { label: operationalText("absent"), value: overview.absent, variant: "negative" },
  ], false);
  renderBarChart(elements.curatorChart, [
    { label: operationalText("activePrevention"), value: overview.activePrevention, variant: "negative" },
    { label: operationalText("resolvedPrevention"), value: overview.resolvedPrevention, variant: "positive" },
  ], false);
  renderBarChart(elements.monthChart, getMonthlyAttendanceSeries(), false);

  const ranked = overview.rows.slice().sort((a, b) => b.attendance.rate - a.attendance.rate || a.attendance.absent - b.attendance.absent).slice(0, 5);
  elements.topStudentsList.innerHTML = ranked.map((student) => `<div class="ranking-row"><div><strong>${escapeHtml(student.name)}</strong><div class="muted-text">${escapeHtml(student.group)}</div></div><div><strong>${student.attendance.rate}%</strong><div class="muted-text">${operationalText("absent")}: ${student.attendance.absent}</div></div></div>`).join("");

  elements.riskOverviewList.innerHTML = [
    [operationalText("attendance"), `${overview.rate}%`],
    [operationalText("present"), overview.present],
    [operationalText("absent"), overview.absent],
    [operationalText("perfectAttendance"), overview.perfectAttendance],
  ].map(([label, value]) => `<div class="summary-row"><strong>${escapeHtml(String(label))}</strong><span class="risk-meta">${escapeHtml(String(value))}</span></div>`).join("");

  const focused = overview.rows.filter((student) => student.activeCases > 0 || (student.attendance.filled > 0 && student.attendance.rate < 95)).sort((a, b) => b.activeCases - a.activeCases || a.attendance.rate - b.attendance.rate).slice(0, 8);
  elements.attentionStudentsList.innerHTML = focused.length
    ? focused.map((student) => `<div class="summary-row"><strong>${escapeHtml(student.name)}</strong><span class="risk-meta">${operationalText("attendance")}: ${student.attendance.rate}% · ${operationalText("absent")}: ${student.attendance.absent}</span><span class="muted-text">${operationalText("activePrevention")}: ${student.activeCases}</span></div>`).join("")
    : `<div class="empty-state"><p>${escapeHtml(operationalText("noAttention"))}</p></div>`;
}

function renderReports() {
  elements.reportHeading.textContent = operationalText("reportAttendance");
  elements.reportGeneratedAt.textContent = t("heading.reportGenerated");
  const canUseAiReport = canUseAiInsights();
  const aiReportCard = elements.reportAiBody?.closest(".report-card");
  const hasCurrentAiReport = aiGroupReportState.analysis && aiGroupReportState.scopeKey === getCurrentReportScopeKey();
  elements.generateAiReportInline.textContent = t(hasCurrentAiReport ? "action.refreshAiReport" : "action.generateAiReport");
  elements.generateAiReportInline.classList.toggle("hidden", !canUseAiReport);
  elements.generateAiReportInline.disabled = !canUseAiReport || aiGroupReportState.loading;
  aiReportCard?.classList.toggle("hidden", !canUseAiReport);
  elements.printReportInline.textContent = t("action.print");
  elements.downloadReportInline.textContent = t("action.downloadTxt");
  elements.reportHighlightsHeading.textContent = operationalText("overview");
  elements.reportFocusHeading.textContent = operationalText("attention");
  elements.reportEventsHeading.textContent = t("heading.reportEvents");
  elements.reportTextHeading.textContent = t("heading.reportText");
  elements.reportAiHeading.textContent = t("heading.reportAi");

  const students = getScopeStudents();
  const overview = getOperationalOverview(students);
  const events = getScopeEvents();
  elements.reportMetrics.innerHTML = [
    statCard(t("misc.studentsInScope"), students.length, displayGroup(ui.activeGroup), "blue"),
    statCard(operationalText("attendance"), `${overview.rate}%`, `${overview.filled} ${operationalText("filled").toLowerCase()}`, "green"),
    statCard(operationalText("absent"), overview.absent, operationalText("absent"), overview.absent ? "yellow" : "green"),
    statCard(operationalText("activePrevention"), overview.activePrevention, operationalText("prevention"), overview.activePrevention ? "red" : "blue"),
  ].join("");

  const highlights = [
    `${operationalText("present")}: ${overview.present}`,
    `${operationalText("absent")}: ${overview.absent}`,
    `${operationalText("perfectAttendance")}: ${overview.perfectAttendance}`,
    `${operationalText("resolvedPrevention")}: ${overview.resolvedPrevention}`,
    `${operationalText("completedEvents")}: ${events.filter((eventItem) => eventItem.status === "completed").length}`,
  ];
  elements.reportHighlights.innerHTML = highlights.map((item) => `<div class="summary-row"><strong>${escapeHtml(item)}</strong></div>`).join("");

  const focusItems = overview.rows.filter((student) => student.activeCases > 0 || (student.attendance.filled > 0 && student.attendance.rate < 95)).sort((a, b) => b.activeCases - a.activeCases || a.attendance.rate - b.attendance.rate).slice(0, 8);
  elements.reportFocusList.innerHTML = focusItems.length
    ? focusItems.map((student) => `<div class="summary-row"><strong>${escapeHtml(student.name)}</strong><span class="risk-meta">${operationalText("attendance")}: ${student.attendance.rate}% · ${operationalText("absent")}: ${student.attendance.absent}</span><span class="muted-text">${operationalText("activePrevention")}: ${student.activeCases}</span></div>`).join("")
    : `<div class="summary-row"><strong>${escapeHtml(operationalText("noAttention"))}</strong></div>`;

  const eventItems = events.slice().sort((left, right) => parseDateInput(left.date) - parseDateInput(right.date)).slice(0, 5);
  elements.reportEventList.innerHTML = eventItems.length
    ? eventItems.map((eventItem) => `<div class="summary-row"><strong>${escapeHtml(eventItem.title)}</strong><span>${escapeHtml(`${formatDate(eventItem.date)} · ${enumLabel("eventStatus", eventItem.status)}`)}</span></div>`).join("")
    : `<div class="summary-row"><strong>${escapeHtml(t("report.noEvents"))}</strong></div>`;
  elements.reportTextPreview.textContent = buildReportText();
  if (canUseAiReport) renderAiGroupReportCard();
}

function buildReportText() {
  const students = getScopeStudents();
  const overview = getOperationalOverview(students);
  const events = getScopeEvents();
  const lines = [
    state.profile.collegeName,
    operationalText("reportAttendance"),
    state.profile.semester,
    "",
    t("report.scope", { group: displayGroup(ui.activeGroup) }),
    t("report.generated", { date: formatDate(today()) }),
    "",
    `${operationalText("attendance")}: ${overview.rate}%`,
    `${operationalText("present")}: ${overview.present}`,
    `${operationalText("absent")}: ${overview.absent}`,
    `${operationalText("activePrevention")}: ${overview.activePrevention}`,
    `${operationalText("resolvedPrevention")}: ${overview.resolvedPrevention}`,
    "",
    operationalText("attention"),
  ];
  const focus = overview.rows.filter((student) => student.activeCases > 0 || (student.attendance.filled > 0 && student.attendance.rate < 95)).sort((a, b) => b.activeCases - a.activeCases || a.attendance.rate - b.attendance.rate).slice(0, 8);
  if (focus.length) {
    focus.forEach((student) => lines.push(`- ${student.name} (${student.group}) — ${operationalText("attendance").toLowerCase()}: ${student.attendance.rate}%, ${operationalText("absent").toLowerCase()}: ${student.attendance.absent}, ${operationalText("activePrevention").toLowerCase()}: ${student.activeCases}`));
  } else {
    lines.push(`- ${operationalText("noAttention")}`);
  }
  lines.push("", t("report.events"));
  events.slice().sort((left, right) => parseDateInput(left.date) - parseDateInput(right.date)).slice(0, 5).forEach((eventItem) => lines.push(`- ${eventItem.title} — ${formatDate(eventItem.date)} — ${enumLabel("eventStatus", eventItem.status)}`));
  return lines.join("\n");
}
