const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { URL } = require("node:url");
const crypto = require("node:crypto");

const config = require("./server/config");
const { createAiClient } = require("./server/ai-client");
const { createDatabase } = require("./server/database");
const { createHttpUtils } = require("./server/http-utils");
const { createSessionStore, hashPassword, verifyPassword } = require("./server/security");
const { createUserRepository } = require("./server/user-repository");

const HOST = config.host;
const PORT = config.port;
const ROOT_DIR = config.rootDir;
const DATA_DIR = config.dataDir;
const DATABASE_PATH = config.databasePath;
const PRETTY_STATE_PATH = config.prettyStatePath;
const MATERIAL_UPLOAD_DIR = config.materialUploadDir;
const MATERIAL_UPLOAD_URL_PREFIX = config.materialUploadUrlPrefix;
const MATERIAL_UPLOAD_MAX_FILES = config.materialUploadMaxFiles;
const MATERIAL_UPLOAD_MAX_FILE_BYTES = config.materialUploadMaxFileBytes;
const AI_PROVIDER_MISSING_MESSAGE = "ИИ-ключ не настроен. Добавьте GROQ_API_KEY, GEMINI_API_KEY или OPENAI_API_KEY в файл .env и перезапустите сервер.";

const db = createDatabase(config);
const userRepository = createUserRepository(db);
const { callAiProvider, getAiProvider } = createAiClient(config.ai);
const {
  applyCors,
  readJsonBody,
  readMaterialUploadBody,
  readRequestBuffer,
  respondJson,
  respondText,
  serveStaticFile,
} = createHttpUtils(ROOT_DIR);
const {
  clearSessionCookie,
  createDemoSession,
  createUserSession,
  destroySession,
  destroySessionsForUserIds,
  getSession,
  getSid,
  setSessionCookie,
} = createSessionStore();

const dbFindUserByEmail = userRepository.findByEmail;
const dbFindUserById = userRepository.findById;
const dbCreateUser = userRepository.create;
const dbUpdateUserLinkedStudentId = userRepository.updateLinkedStudentId;
const dbFindUsersByLinkedStudentId = userRepository.findByLinkedStudentId;
const dbFindUsersByEmails = userRepository.findByEmails;
const dbUpdateUser = userRepository.update;
const dbDeleteUsersByIds = userRepository.deleteByIds;
const dbGetAllUsersRaw = userRepository.getAllRaw;
const dbGetAllUsers = userRepository.getAll;
const safeUser = userRepository.toSafeUser;
const DEFAULT_GROUP = "ИС22-4Б";
const GROUP_SCOPE_ALL = "__all__";
const EVENT_GROUP_ALL = "__all_groups__";
const LANGUAGES = ["ru", "kz", "en"];
const THEMES = ["light", "dark"];
const ACCOUNT_ROLES = ["admin", "college_admin", "curator", "student"];
const DEFAULT_CURATOR_NAME = "Сауле Бактыбаевна";
const PROJECT_DEMO_REVISION = 6;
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
    address: "г. Алматы, ул. Жандосова, дом 13, кв. 13",
    status: "active",
    risk: "low",
    note: "Активно участвует в спортивных и групповых мероприятиях.",
  },
  "is22b-15": {
    name: "Кенесарин Рамазан Айтжанұлы",
    email: "ramazan.ken@scm.local",
    phone: "+7 777 210 15 15",
    address: "г. Алматы, мкр. Самал-2, дом 15, кв. 15",
    status: "active",
    risk: "low",
    note: "Ответственный студент группы по учебной дисциплине и цифровым проектам.",
  },
};

const ACCOUNTING_STATUSES = ["none", "college", "city"];
const FAMILY_STATUSES = ["standard", "large"];
const HEALTH_STATUSES = ["standard", "disability"];
const REGISTRATION_TYPES = ["urban", "nonresident"];
const ORPHAN_STATUSES = ["none", "care"];
const ATTENDANCE_MONTHS = [
  ["2025-09", 2025, 8], ["2025-10", 2025, 9], ["2025-11", 2025, 10],
  ["2025-12", 2025, 11], ["2026-01", 2026, 0], ["2026-02", 2026, 1],
  ["2026-03", 2026, 2], ["2026-04", 2026, 3], ["2026-05", 2026, 4],
  ["2026-06", 2026, 5],
];
const KZ_NON_WORKING_DAYS = new Set([
  "2025-10-25", "2025-10-27", "2025-12-16",
  "2026-01-01", "2026-01-02", "2026-01-07",
  "2026-03-08", "2026-03-09", "2026-03-21", "2026-03-22", "2026-03-23", "2026-03-24", "2026-03-25",
  "2026-05-01", "2026-05-07", "2026-05-09", "2026-05-11", "2026-05-27",
]);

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

const DEPUTY_DEMO_GROUPS = [
  {
    group: "П23-2А",
    prefix: "p23-2a",
    curator: "Айман Сериковна",
    students: [
      "Алиев Данияр Русланович",
      "Бекжанова Аружан Маратовна",
      "Досмухамедов Арсен Канатович",
      "Ким Виктория Олеговна",
      "Нуртаев Санжар Ерланұлы",
      "Садыкова Милана Азаматовна",
    ],
  },
  {
    group: "ИС23-3А",
    prefix: "is23-3a",
    curator: "Дана Ерлановна",
    students: [
      "Абилов Мирас Серикович",
      "Ахметова Томирис Нурлановна",
      "Жумабек Айдос Маратович",
      "Иванова София Андреевна",
      "Омаров Алихан Берикович",
      "Тлеубаева Аделя Ринатовна",
    ],
  },
  {
    group: "П22-4Г",
    prefix: "p22-4g",
    curator: "Нуржан Талгатович",
    students: [
      "Аманжолов Ислам Дарханович",
      "Габдуллина Диана Рустемовна",
      "Касымов Арман Олжасович",
      "Ли Екатерина Денисовна",
      "Серикбай Нурали Асхатович",
      "Шарипова Камилла Ермековна",
    ],
  },
];

ensureSeedState();
ensureDeputyDemoData();
applyProjectDemoRevision();
syncReadableStateTables(readState());

const server = http.createServer(async (request, response) => {
  try {
    applyCors(response);

    if (request.method === "OPTIONS") {
      response.writeHead(204);
      response.end();
      return;
    }

    const url = new URL(request.url || "/", `http://${request.headers.host || "127.0.0.1"}`);

    if (url.pathname.startsWith("/api/")) {
      await handleApiRequest(request, response, url.pathname);
      return;
    }

    serveStaticFile(response, url.pathname);
  } catch (error) {
    console.error(error);
    respondJson(response, 500, { error: "Внутренняя ошибка сервера." });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`SCM server is running at http://127.0.0.1:${PORT}`);
  console.log(`SQLite database: ${DATABASE_PATH}`);
});

function ensureSeedState() {
  const row = db.prepare("SELECT id FROM app_state WHERE id = 1").get();
  if (!row) {
    writeState(seedState());
  }
}

function seedState() {
  const students = [];

  const is224bStudents = [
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

  is224bStudents.forEach((name, index) => {
    const id = `is22b-${String(index + 1).padStart(2, "0")}`;
    students.push(
      makeStudent(id, name, DEFAULT_GROUP, {
        email: id === "is22b-15" ? "ramazan.ken@scm.local" : id === "is22b-13" ? "alan.zma@scm.local" : "",
        phone: id === "is22b-15" ? "+7 777 210 15 15" : id === "is22b-13" ? "+7 777 210 13 13" : "",
        fileNumber: `ИС22-4Б-${String(index + 1).padStart(3, "0")}`,
        status: ["is22b-12", "is22b-19", "is22b-20"].includes(id)
          ? "support"
          : ["is22b-15", "is22b-21"].includes(id)
            ? "monitoring"
            : "active",
        risk: ["is22b-19", "is22b-20"].includes(id)
          ? "high"
          : ["is22b-12", "is22b-13", "is22b-15", "is22b-21"].includes(id)
            ? "medium"
            : "low",
        address: id === "is22b-15"
          ? "г. Кызылорда, мкр. Сырдария, дом 15"
          : id === "is22b-13"
            ? "г. Кызылорда, ул. Абая, дом 13"
            : "",
        note: id === "is22b-15"
          ? "Ответственный студент группы по учебной дисциплине и цифровым проектам."
          : id === "is22b-13"
            ? "Активно участвует в спортивных и групповых мероприятиях."
            : "Личное дело заведено. Требуется актуализировать контакты и индивидуальный план сопровождения.",
      }),
    );
  });

  const events = [
    makeEvent("evt-03", "Кураторский час: академическая честность", DEFAULT_GROUP, {
      category: "prevention",
      status: "completed",
      owner: DEFAULT_CURATOR_NAME,
      participants: 24,
      date: "2026-04-02",
      description: "Беседа о дисциплине, посещаемости и правилах колледжа.",
    }),
    makeEvent("evt-04", "Волонтерская акция помощи приюту", DEFAULT_GROUP, {
      category: "volunteering",
      status: "completed",
      owner: DEFAULT_CURATOR_NAME,
      participants: 14,
      date: "2026-04-10",
      description: "Сбор вещей и адресная помощь городскому приюту.",
    }),
    makeEvent("evt-05", "Творческий вечер группы", DEFAULT_GROUP, {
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

  return {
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
    accounts: DEFAULT_ACCOUNTS.map((account) => ({ ...account })),
    students,
    events,
    entries,
    messages: [],
    materials: [],
  };
}

function ensureDeputyDemoData() {
  const currentState = readState();
  let changed = false;

  currentState.students = Array.isArray(currentState.students) ? currentState.students : [];
  currentState.events = Array.isArray(currentState.events) ? currentState.events : [];
  currentState.entries = Array.isArray(currentState.entries) ? currentState.entries : [];
  currentState.groupWorkspaces = currentState.groupWorkspaces && typeof currentState.groupWorkspaces === "object"
    ? currentState.groupWorkspaces
    : {};

  if (migrateGroupName(currentState, "ВТ24-1А", "П22-4Г")) {
    changed = true;
  }
  const existingGroups = new Set(currentState.students.map((student) => String(student.group || "").trim()));

  DEPUTY_DEMO_GROUPS.forEach((definition, groupIndex) => {
    if (!existingGroups.has(definition.group)) {
      const groupStudents = definition.students.map((name, index) => {
        const id = `${definition.prefix}-${String(index + 1).padStart(2, "0")}`;
        return makeStudent(id, name, definition.group, {
          curator: definition.curator,
          fileNumber: `${definition.group}-${String(index + 1).padStart(3, "0")}`,
          phone: `+7 700 ${230 + groupIndex} ${String(index + 1).padStart(2, "0")} ${String(10 + index).padStart(2, "0")}`,
          status: index === 4 ? "support" : index === 2 ? "monitoring" : "active",
          risk: index === 4 ? "high" : index === 2 ? "medium" : "low",
          note: index === 4
            ? "Демонстрационный пример индивидуального сопровождения обучающегося."
            : "Демонстрационная карточка обучающегося для мониторинга заместителем директора.",
        });
      });
      currentState.students.push(...groupStudents);

      const eventOneId = `${definition.prefix}-event-1`;
      const eventTwoId = `${definition.prefix}-event-2`;
      currentState.events.push(
        makeEvent(eventOneId, "Кураторский час по профилактике правонарушений", definition.group, {
          category: "prevention",
          status: "completed",
          owner: definition.curator,
          participants: definition.students.length,
          date: `2026-0${2 + groupIndex}-12`,
          description: "Обсуждение правил внутреннего распорядка, ответственности и безопасного поведения.",
        }),
        makeEvent(eventTwoId, "Общественно полезная акция группы", definition.group, {
          category: "volunteering",
          status: groupIndex === 2 ? "planned" : "completed",
          owner: definition.curator,
          participants: Math.max(definition.students.length - 1, 1),
          date: `2026-0${3 + groupIndex}-20`,
          description: "Командное мероприятие, направленное на развитие ответственности и взаимопомощи.",
        }),
      );
      currentState.entries.push(
        makeEntry(`${definition.prefix}-entry-1`, groupStudents[0].id, "achievement", "social", 5, `2026-0${3 + groupIndex}-21`, {
          eventId: eventTwoId,
          description: "Активное участие в подготовке группового мероприятия.",
          measure: "Отмечен куратором в итоговой сводке.",
        }),
        makeEntry(`${definition.prefix}-entry-2`, groupStudents[4].id, "violation", "tardiness", -2, `2026-0${2 + groupIndex}-14`, {
          eventId: eventOneId,
          description: "Повторное опоздание на начало учебных занятий.",
          measure: "Проведена индивидуальная профилактическая беседа.",
        }),
      );
      changed = true;
    }

    if (!currentState.groupWorkspaces[definition.group]) {
      currentState.groupWorkspaces[definition.group] = normalizeGroupWorkspace({
        profile: {
          collegeName: currentState.profile?.collegeName || "SCM College",
          curatorName: definition.curator,
          curatorRole: `Куратор группы ${definition.group}`,
          semester: currentState.profile?.semester || "2025-2026 учебный год",
          reportNote: "Демонстрационная группа для сводного мониторинга учебно-воспитательной работы.",
        },
        yearPlan: defaultYearPlan().map((month, index) => ({
          ...month,
          goals: index < 3 ? "Профилактика нарушений и развитие студенческого самоуправления" : "",
          tasks: index < 3 ? "Кураторский час, индивидуальные беседы, участие в мероприятиях колледжа" : "",
          result: index < 2 ? "Запланированные мероприятия проведены" : "",
          done: index < 2,
        })),
        materials: [],
      }, definition.group);
      changed = true;
    }
  });

  if (changed) {
    writeState(currentState);
  }
}

function migrateGroupName(currentState, oldGroup, newGroup) {
  let changed = false;
  (currentState.students || []).forEach((student) => {
    if (student.group === oldGroup) {
      student.group = newGroup;
      student.fileNumber = String(student.fileNumber || "").replace(oldGroup, newGroup);
      changed = true;
    }
  });
  (currentState.events || []).forEach((eventItem) => {
    if (eventItem.group === oldGroup) {
      eventItem.group = newGroup;
      changed = true;
    }
  });
  (currentState.accounts || []).forEach((account) => {
    if (account.group === oldGroup) {
      account.group = newGroup;
      changed = true;
    }
  });
  if (currentState.groupWorkspaces?.[oldGroup]) {
    currentState.groupWorkspaces[newGroup] = normalizeGroupWorkspace(
      currentState.groupWorkspaces[oldGroup],
      newGroup,
      currentState.groupWorkspaces[oldGroup]
    );
    delete currentState.groupWorkspaces[oldGroup];
    changed = true;
  }
  return changed;
}

function applyProjectDemoRevision() {
  const currentState = readState();
  if (Number(currentState.demoRevision || 0) >= PROJECT_DEMO_REVISION) {
    return;
  }

  const streets = [
    "ул. Абая", "ул. Жандосова", "ул. Толе би", "ул. Сатпаева", "ул. Розыбакиева",
    "ул. Навои", "ул. Байтурсынова", "ул. Макатаева", "пр. Райымбека", "мкр. Самал-2",
  ];
  const protectedStudentIds = new Set(["is22b-13", "is22b-15"]);

  const canonicalMainStudents = seedState().students.filter((student) => student.group === DEFAULT_GROUP);
  const existingStudentIds = new Set((currentState.students || []).map((student) => student.id));
  canonicalMainStudents.forEach((student) => {
    if (!existingStudentIds.has(student.id)) {
      currentState.students.push(student);
      existingStudentIds.add(student.id);
    }
  });

  currentState.students = (currentState.students || []).map((student, index) => {
    const normalized = normalizeStudent(student);
    const protectedStudent = protectedStudentIds.has(normalized.id);
    const localIndex = Math.max(1, Number(String(normalized.fileNumber || "").match(/(\d{1,3})$/)?.[1] || index + 1));
    return normalizeStudent({
      ...normalized,
      phone: normalized.phone || `+7 707 ${String(310 + (index % 80)).padStart(3, "0")} ${String(10 + (index % 89)).padStart(2, "0")} ${String(20 + (index % 79)).padStart(2, "0")}`,
      parentContact: normalized.parentContact || `+7 701 ${String(410 + (index % 80)).padStart(3, "0")} ${String(20 + (index % 79)).padStart(2, "0")} ${String(30 + (index % 69)).padStart(2, "0")}`,
      email: normalized.email || `${studentEmailSlug(normalized.name)}.${localIndex}@scm.local`,
      birthDate: normalized.birthDate || `200${6 + (index % 3)}-${String(1 + ((index * 5) % 12)).padStart(2, "0")}-${String(1 + ((index * 7) % 27)).padStart(2, "0")}`,
      fileNumber: normalized.fileNumber || `${normalized.group}-${String(localIndex).padStart(3, "0")}`,
      address: protectedStudent
        ? (normalized.id === "is22b-15" ? "г. Алматы, мкр. Самал-2, дом 15, кв. 15" : "г. Алматы, ул. Жандосова, дом 13, кв. 13")
        : `г. Алматы, ${streets[index % streets.length]}, дом ${12 + (index % 70)}, кв. ${1 + (index % 90)}`,
      registrationType: "urban",
      status: protectedStudent ? "active" : normalized.status,
      risk: protectedStudent ? "low" : normalized.risk,
      accountingStatus: protectedStudent ? "none" : normalized.accountingStatus,
      familyStatus: protectedStudent ? "standard" : normalized.familyStatus,
      healthStatus: protectedStudent ? "standard" : normalized.healthStatus,
      orphanStatus: protectedStudent ? "none" : normalized.orphanStatus,
      remarks2526: protectedStudent ? "" : normalized.remarks2526,
      customInfo: protectedStudent ? "" : normalized.customInfo,
    });
  });

  const groups = getKnownGroups(currentState);
  groups.forEach((group) => {
    const groupStudents = currentState.students.filter((student) => student.group === group);
    if (!groupStudents.length) {
      return;
    }
    const workspace = ensureGroupWorkspace(currentState, group);
    const existingRecords = normalizeCuratorRecords(workspace.curatorRecords);
    workspace.curatorRecords = {
      ...existingRecords,
      version: 3,
      academicYear: "2025-2026",
      attendance: { months: buildDemoAttendance(groupStudents, group) },
      nk2: buildDemoNk2(groupStudents, existingRecords.nk2),
      social: buildDemoSocial(groupStudents, existingRecords.social),
      prevention: Array.isArray(existingRecords.prevention) && existingRecords.prevention.length
        ? existingRecords.prevention.filter((item) => !protectedStudentIds.has(String(item.studentId || "")))
        : buildDemoPrevention(groupStudents, group),
    };
  });

  currentState.demoRevision = PROJECT_DEMO_REVISION;
  writeState(currentState);
}

function studentEmailSlug(name) {
  const transliteration = {
    а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"e",ж:"zh",з:"z",и:"i",й:"i",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"h",ц:"c",ч:"ch",ш:"sh",щ:"sh",ъ:"",ы:"y",ь:"",э:"e",ю:"yu",я:"ya",ә:"a",ғ:"g",қ:"q",ң:"n",ө:"o",ұ:"u",ү:"u",һ:"h",і:"i",
  };
  const shortName = String(name || "student").trim().toLowerCase().split(/\s+/).slice(0, 2).join(".");
  return shortName.split("").map((char) => transliteration[char] ?? (/^[a-z0-9.]$/.test(char) ? char : ".")).join("").replace(/\.+/g, ".").replace(/^\.|\.$/g, "") || "student";
}

function buildDemoAttendance(students, group) {
  const months = {};
  ATTENDANCE_MONTHS.forEach(([key, year, monthIndex]) => {
    months[key] = {};
    if (key === "2026-06") {
      return;
    }
    const days = new Date(year, monthIndex + 1, 0).getDate();
    students.forEach((student, studentIndex) => {
      const dayMarks = {};
      for (let day = 1; day <= days; day += 1) {
        const date = new Date(year, monthIndex, day);
        const dateKey = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        if ([0, 6].includes(date.getDay()) || KZ_NON_WORKING_DAYS.has(dateKey)) {
          continue;
        }
        const protectedStudent = ["is22b-13", "is22b-15"].includes(student.id);
        const seed = stableNumber(`${group}|${student.id}|${dateKey}`);
        const absenceModulo = studentIndex % 7 === 0 ? 13 : studentIndex % 5 === 0 ? 17 : 29;
        dayMarks[String(day)] = protectedStudent || seed % absenceModulo !== 0 ? "+" : "-";
      }
      months[key][student.id] = dayMarks;
    });
  });
  return months;
}

function buildDemoPrevention(students, group) {
  const candidates = students.filter((student) => !["is22b-13", "is22b-15"].includes(student.id));
  const templates = [
    ["lateness", "Зафиксированы повторяющиеся опоздания на первые занятия.", "conversation", "monitoring", 4],
    ["uniform", "Неоднократно не соблюдались требования к внешнему виду.", "representative", "improving", 3],
    ["language", "Зафиксировано нарушение норм общения со сверстниками.", "community", "resolved", 2],
  ];
  return templates.filter((_, index) => candidates[index * 2]).map((template, index) => {
    const student = candidates[index * 2];
    return {
      id: `prevention-${group.replace(/[^\p{L}\p{N}]+/gu, "-").toLowerCase()}-${index + 1}`,
      studentId: student.id,
      category: template[0],
      description: template[1],
      occurrences: template[4],
      measure: template[2],
      status: template[3],
      date: `2026-0${index + 1}-${String(10 + index * 4).padStart(2, "0")}`,
      followUpDate: `2026-0${index + 2}-${String(12 + index * 4).padStart(2, "0")}`,
      result: index === 2 ? "После проведенной работы повторных случаев не зафиксировано." : "Проведена беседа и установлен повторный контроль.",
      createdAt: `2026-0${index + 1}-${String(10 + index * 4).padStart(2, "0")}T09:00:00.000Z`,
    };
  });
}

function buildDemoNk2(students, existing = {}) {
  return Object.fromEntries(students.map((student, index) => {
    const previous = existing?.[student.id] || {};
    const date = String(student.birthDate || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    const birthDay = date?.[3] || previous.birthDay || "";
    const birthMonth = date?.[2] || previous.birthMonth || "";
    const birthYear = date?.[1] || previous.birthYear || "";
    return [student.id, {
      ...previous,
      birthDay,
      birthMonth,
      birthYear,
      birthDate: birthDay && birthMonth && birthYear ? `${birthDay}.${birthMonth}.${birthYear}` : "",
      iin: previous.iin || `000000${String(index + 1).padStart(6, "0")}`,
      parentInfo: previous.parentInfo || "Законный представитель: сведения заполнены; место работы: организация города Алматы",
      arrivedFrom: "г. Алматы",
      address: student.address,
      studentPhone: student.phone,
      representativePhone: student.parentContact,
    }];
  }));
}

function buildDemoSocial(students, existing = {}) {
  return Object.fromEntries(students.map((student, index) => {
    const previous = existing?.[student.id] || {};
    const protectedStudent = ["is22b-13", "is22b-15"].includes(student.id);
    return [student.id, {
      ...previous,
      gender: previous.gender || (index % 4 === 0 ? "female" : "male"),
      nationality: "казах",
      club: previous.club ?? index % 3 === 0,
      activist: previous.activist ?? index % 7 === 0,
      nonresident: false,
      dormitory: protectedStudent ? false : Boolean(previous.dormitory),
      renting: protectedStudent ? false : Boolean(previous.renting),
      incompleteFamily: protectedStudent ? false : Boolean(previous.incompleteFamily),
      aspRecipient: protectedStudent ? false : Boolean(previous.aspRecipient),
      difficultSituation: protectedStudent ? false : Boolean(previous.difficultSituation),
      lowIncome: protectedStudent ? false : Boolean(previous.lowIncome),
      largeFamily: protectedStudent ? false : student.familyStatus === "large",
      representative: previous.representative || `Законный представитель обучающегося № ${index + 1}`,
      note: protectedStudent ? "Полная благополучная семья" : (previous.note || student.customInfo || student.remarks2526 || "Сведения заполнены"),
    }];
  }));
}

function stableNumber(value) {
  return [...String(value || "")].reduce((sum, char) => ((sum * 31) + char.charCodeAt(0)) >>> 0, 2166136261);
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
    date: overrides.date || currentDate(),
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
    date: date || currentDate(),
  };
}

function currentDate() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function isPrimaryStudentGroup(group) {
  return String(group || "").trim() === DEFAULT_GROUP;
}

function isLegacyStudentId(studentId) {
  return String(studentId || "").trim().startsWith("legacy-");
}

function isLegacyEventId(eventId) {
  return ["evt-01", "evt-02"].includes(String(eventId || "").trim());
}

function isSmokeGroup(group) {
  return String(group || "").trim().toUpperCase().startsWith("SMOKE-");
}

function pruneStateToPrimaryGroup(currentState = {}) {
  const currentStudents = Array.isArray(currentState.students) ? currentState.students : [];
  const currentEvents = Array.isArray(currentState.events) ? currentState.events : [];
  const currentEntries = Array.isArray(currentState.entries) ? currentState.entries : [];
  const currentAccounts = Array.isArray(currentState.accounts) ? currentState.accounts.map(normalizeAccount) : [];
  const existingUsers = dbGetAllUsersRaw();
  const existingUserIds = new Set(existingUsers.map((user) => String(user.id || "").trim()).filter(Boolean));

  const nextStudents = currentStudents.filter((student) =>
    !isLegacyStudentId(student.id) && String(student.group || "").trim() && !isSmokeGroup(student.group)
  );
  const allowedStudentIds = new Set(nextStudents.map((student) => String(student.id || "")).filter(Boolean));

  const nextEvents = currentEvents.filter((eventItem) =>
    !isLegacyEventId(eventItem.id) && String(eventItem.group || "").trim() && !isSmokeGroup(eventItem.group)
  );
  const allowedEventIds = new Set(nextEvents.map((eventItem) => String(eventItem.id || "")).filter(Boolean));

  const nextEntries = currentEntries.filter((entry) =>
    allowedStudentIds.has(String(entry.studentId || "")) &&
    (!entry.eventId || allowedEventIds.has(String(entry.eventId || "")))
  );

  const nextAccounts = currentAccounts
    .filter((account) => {
      const userId = String(account.userId || getUserIdFromAccountId(account.id, currentState) || "").trim();
      const isRegisteredAccount = !account.isDemo && Boolean(userId);

      if (isSmokeGroup(account.group)) {
        return false;
      }

      if (account.role === "student" && account.linkedStudentId) {
        return allowedStudentIds.has(String(account.linkedStudentId || "").trim());
      }

      if (isRegisteredAccount) {
        return existingUserIds.has(userId);
      }

      return true;
    });

  const currentWorkspaces = currentState.groupWorkspaces && typeof currentState.groupWorkspaces === "object"
    ? currentState.groupWorkspaces
    : {};
  const nextGroupWorkspaces = Object.fromEntries(
    Object.entries(currentWorkspaces).filter(([group]) => !isSmokeGroup(group))
  );

  const changed =
    nextStudents.length !== currentStudents.length ||
    nextEvents.length !== currentEvents.length ||
    nextEntries.length !== currentEntries.length ||
    JSON.stringify(currentAccounts) !== JSON.stringify(nextAccounts) ||
    JSON.stringify(currentWorkspaces) !== JSON.stringify(nextGroupWorkspaces);

  return {
    changed,
    state: {
      ...currentState,
      students: nextStudents,
      events: nextEvents,
      entries: nextEntries,
      accounts: nextAccounts,
      groupWorkspaces: nextGroupWorkspaces,
    },
  };
}

function readState() {
  const row = db.prepare("SELECT data FROM app_state WHERE id = 1").get();
  if (!row) {
    const seeded = pruneStateToPrimaryGroup(seedState()).state;
    writeState(seeded);
    return seeded;
  }

  try {
    const parsed = JSON.parse(row.data);
    const normalized = normalizeState(parsed);
    const pruned = pruneStateToPrimaryGroup(normalized);
    if (JSON.stringify(parsed) !== JSON.stringify(pruned.state) || pruned.changed) {
      writeState(pruned.state);
    }
    return pruned.state;
  } catch (error) {
    const seeded = pruneStateToPrimaryGroup(seedState()).state;
    writeState(seeded);
    return seeded;
  }
}

function writeState(nextState) {
  const normalized = pruneStateToPrimaryGroup(normalizeState(nextState)).state;
  db.prepare(`
    INSERT INTO app_state (id, data, updated_at)
    VALUES (1, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      data = excluded.data,
      updated_at = excluded.updated_at
  `).run(JSON.stringify(normalized), new Date().toISOString());
  fs.writeFileSync(PRETTY_STATE_PATH, `${JSON.stringify(normalized, null, 2)}\n`, "utf8");
  syncReadableStateTables(normalized);
  return normalized;
}

function syncReadableStateTables(state = {}) {
  const safeState = {
    preferences: state.preferences || {},
    profile: state.profile || {},
    accounts: Array.isArray(state.accounts) ? state.accounts : [],
    students: Array.isArray(state.students) ? state.students : [],
    events: Array.isArray(state.events) ? state.events : [],
    entries: Array.isArray(state.entries) ? state.entries : [],
    messages: Array.isArray(state.messages) ? state.messages : [],
    yearPlan: Array.isArray(state.yearPlan) ? state.yearPlan : [],
    groupWorkspaces: state.groupWorkspaces && typeof state.groupWorkspaces === "object"
      ? state.groupWorkspaces
      : {},
  };

  db.exec(`
    DELETE FROM state_preferences;
    DELETE FROM state_profile;
    DELETE FROM state_accounts;
    DELETE FROM state_students;
    DELETE FROM state_events;
    DELETE FROM state_entries;
    DELETE FROM state_messages;
    DELETE FROM state_year_plan;
    DELETE FROM state_group_workspaces;
  `);

  const insertPreference = db.prepare("INSERT INTO state_preferences (key, value) VALUES (?, ?)");
  Object.entries(safeState.preferences).forEach(([key, value]) => {
    insertPreference.run(String(key), String(value ?? ""));
  });

  const insertProfile = db.prepare("INSERT INTO state_profile (key, value) VALUES (?, ?)");
  Object.entries(safeState.profile).forEach(([key, value]) => {
    insertProfile.run(String(key), String(value ?? ""));
  });

  const insertAccount = db.prepare(`
    INSERT INTO state_accounts
      (id, role, name, email, group_name, linked_student_id, source, is_demo, is_active, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  safeState.accounts.forEach((account) => {
    const normalized = normalizeAccount(account);
    insertAccount.run(
      normalized.id,
      normalized.role,
      normalized.name,
      normalized.email,
      normalized.group,
      normalized.linkedStudentId,
      normalized.source,
      normalized.isDemo ? 1 : 0,
      normalized.isActive === false ? 0 : 1,
      normalized.createdAt
    );
  });

  const insertStudent = db.prepare(`
    INSERT INTO state_students
      (id, name, group_name, curator, phone, parent_contact, email, birth_date, file_number, file_status,
       personal_file_name, personal_file_url, address, status, risk, note, accounting_status, remarks_2526,
       family_status, health_status, registration_type, orphan_status, custom_info)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  safeState.students.forEach((student) => {
    const normalized = normalizeStudent(student);
    insertStudent.run(
      normalized.id,
      normalized.name,
      normalized.group,
      normalized.curator,
      normalized.phone,
      normalized.parentContact,
      normalized.email,
      normalized.birthDate,
      normalized.fileNumber,
      normalized.fileStatus,
      normalized.personalFileName,
      normalized.personalFileUrl,
      normalized.address,
      normalized.status,
      normalized.risk,
      normalized.note,
      normalized.accountingStatus,
      normalized.remarks2526,
      normalized.familyStatus,
      normalized.healthStatus,
      normalized.registrationType,
      normalized.orphanStatus,
      normalized.customInfo
    );
  });

  const insertEvent = db.prepare(`
    INSERT INTO state_events
      (id, title, group_name, category, date, owner, status, participants, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  safeState.events.forEach((eventItem) => {
    const normalized = normalizeEvent(eventItem);
    insertEvent.run(
      normalized.id,
      normalized.title,
      normalized.group,
      normalized.category,
      normalized.date,
      normalized.owner,
      normalized.status,
      Number(normalized.participants || 0),
      normalized.description
    );
  });

  const insertEntry = db.prepare(`
    INSERT INTO state_entries
      (id, student_id, event_id, type, category, description, measure, points, date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  safeState.entries.forEach((entry) => {
    const normalized = normalizeEntry(entry);
    insertEntry.run(
      normalized.id,
      normalized.studentId,
      normalized.eventId,
      normalized.type,
      normalized.category,
      normalized.description,
      normalized.measure,
      Number(normalized.points || 0),
      normalized.date
    );
  });

  const insertMessage = db.prepare(`
    INSERT INTO state_messages
      (id, channel, student_id, from_account_id, from_role, from_name, text, created_at,
       read_by_json, attachments_count, attachments_json)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  safeState.messages.forEach((message) => {
    const normalized = normalizeMessage(message);
    insertMessage.run(
      normalized.id,
      normalized.channel,
      normalized.studentId,
      normalized.fromAccountId,
      normalized.fromRole,
      normalized.fromName,
      normalized.text,
      normalized.createdAt,
      JSON.stringify(normalized.readBy || []),
      Array.isArray(normalized.attachments) ? normalized.attachments.length : 0,
      JSON.stringify(normalized.attachments || [])
    );
  });

  const insertYearPlan = db.prepare(`
    INSERT INTO state_year_plan (month_index, month, goals, tasks, result, done)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  safeState.yearPlan.map(normalizeYearPlanMonth).forEach((month, index) => {
    insertYearPlan.run(
      index + 1,
      month.month,
      month.goals,
      month.tasks,
      month.result,
      month.done ? 1 : 0
    );
  });

  const insertGroupWorkspace = db.prepare(`
    INSERT INTO state_group_workspaces
      (group_name, profile_json, year_plan_json, materials_json, curator_records_json,
       deleted_material_ids_json, deleted_file_hrefs_json, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  Object.entries(safeState.groupWorkspaces).forEach(([group, workspace]) => {
    const normalized = normalizeGroupWorkspace(workspace, group);
    insertGroupWorkspace.run(
      normalized.group,
      JSON.stringify(normalized.profile),
      JSON.stringify(normalized.yearPlan),
      JSON.stringify(normalized.materials),
      JSON.stringify(normalized.curatorRecords),
      JSON.stringify(normalized.deletedMaterialIds),
      JSON.stringify(normalized.deletedMaterialFileHrefs),
      new Date().toISOString()
    );
  });
}

function mergeById(existingItems = [], incomingItems = []) {
  const incoming = Array.isArray(incomingItems) ? incomingItems : [];
  const existing = Array.isArray(existingItems) ? existingItems : [];
  const merged = new Map();

  incoming.forEach((item) => {
    if (item?.id) {
      merged.set(String(item.id), item);
    }
  });

  existing.forEach((item) => {
    if (!item?.id) {
      return;
    }
    const key = String(item.id);
    if (!merged.has(key)) {
      merged.set(key, item);
    }
  });

  return Array.from(merged.values());
}

function isStudentChatChannel(channel = "") {
  return String(channel || "").startsWith("student:");
}

function parseStudentChatChannel(channel = "") {
  return String(channel || "").replace(/^student:/, "").split(":").filter(Boolean);
}

function canActorUseChatMessage(actor = null, message = {}) {
  if (!actor) {
    return false;
  }
  if (actor.role === "student") {
    const linkedStudentId = String(actor.linkedStudentId || "").trim();
    if (isStudentChatChannel(message.channel)) {
      return parseStudentChatChannel(message.channel).includes(linkedStudentId);
    }
    return ["curator", "admin"].includes(message.channel) && message.studentId === linkedStudentId;
  }
  if (actor.role === "curator") {
    return message.channel === "curator";
  }
  if (actor.role === "admin") {
    return message.channel === "admin";
  }
  return false;
}

function matchesChatClearRequest(message = {}, request = {}) {
  if (!request?.channel || message.channel !== request.channel) {
    return false;
  }
  if (isStudentChatChannel(request.channel)) {
    return true;
  }
  return String(message.studentId || "") === String(request.studentId || "");
}

function chatMessageHasPayload(message = {}) {
  return Boolean(String(message.text || "").trim() || (Array.isArray(message.attachments) && message.attachments.length));
}

function normalizeChatClearRequests(requests = [], actor = null) {
  return (Array.isArray(requests) ? requests : [])
    .map((request) => ({
      channel: String(request?.channel || "").trim(),
      studentId: String(request?.studentId || "").trim(),
    }))
    .filter((request) => {
      const sample = {
        channel: request.channel,
        studentId: request.studentId,
      };
      return request.channel && canActorUseChatMessage(actor, sample);
    });
}

function mergeChatMessages(currentMessages = [], incomingMessages = [], actor = null, clearRequests = []) {
  const merged = new Map();
  const normalizedClearRequests = normalizeChatClearRequests(clearRequests, actor);
  (Array.isArray(currentMessages) ? currentMessages : []).forEach((message) => {
    const normalized = normalizeMessage(message);
    if (normalized.id && chatMessageHasPayload(normalized)) {
      if (normalizedClearRequests.some((request) => matchesChatClearRequest(normalized, request))) {
        return;
      }
      merged.set(normalized.id, normalized);
    }
  });
  (Array.isArray(incomingMessages) ? incomingMessages : []).forEach((message) => {
    const normalized = normalizeMessage(message);
    if (!normalized.id || !chatMessageHasPayload(normalized)) {
      return;
    }
    if (!canActorUseChatMessage(actor, normalized)) {
      return;
    }
    if (normalizedClearRequests.some((request) => matchesChatClearRequest(normalized, request))) {
      return;
    }
    merged.set(normalized.id, normalized);
  });
  return Array.from(merged.values()).sort((left, right) =>
    String(left.createdAt).localeCompare(String(right.createdAt))
  );
}

function mergeStateForSave(currentState = {}, incomingState = {}, actor = null) {
  if (actor?.role === "student") {
    return {
      ...currentState,
      messages: mergeChatMessages(currentState.messages, incomingState.messages, actor, incomingState.chatClearRequests),
    };
  }
  if (actor?.role === "curator") {
    const group = normalizeGroupName(actor.group);
    if (!group) {
      return currentState;
    }
    const workspace = ensureGroupWorkspace(currentState, group, { curatorName: actor.name });
    const currentStudentsById = new Map((currentState.students || []).map((student) => [String(student.id), student]));
    const incomingStudents = (Array.isArray(incomingState.students) ? incomingState.students : [])
      .map(normalizeStudent)
      .filter((student) => {
        const existing = currentStudentsById.get(String(student.id));
        return student.group === group && (!existing || existing.group === group);
      });
    const groupStudentIds = new Set([
      ...(currentState.students || []).filter((student) => student.group === group).map((student) => String(student.id)),
      ...incomingStudents.map((student) => String(student.id)),
    ]);
    const currentEventsById = new Map((currentState.events || []).map((eventItem) => [String(eventItem.id), eventItem]));
    const incomingEvents = (Array.isArray(incomingState.events) ? incomingState.events : [])
      .map(normalizeEvent)
      .filter((eventItem) => {
        const existing = currentEventsById.get(String(eventItem.id));
        return eventItem.group === group && (!existing || existing.group === group);
      });
    const groupEventIds = new Set([
      ...(currentState.events || []).filter((eventItem) => eventItem.group === group).map((eventItem) => String(eventItem.id)),
      ...incomingEvents.map((eventItem) => String(eventItem.id)),
    ]);
    const currentEntriesById = new Map((currentState.entries || []).map((entry) => [String(entry.id), entry]));
    const incomingEntries = (Array.isArray(incomingState.entries) ? incomingState.entries : [])
      .map(normalizeEntry)
      .filter((entry) => {
        const existing = currentEntriesById.get(String(entry.id));
        const existingBelongsToGroup = !existing || groupStudentIds.has(String(existing.studentId));
        return existingBelongsToGroup && groupStudentIds.has(String(entry.studentId)) && (!entry.eventId || groupEventIds.has(String(entry.eventId)));
      });

    const nextWorkspace = normalizeGroupWorkspace({
      profile: {
        ...workspace.profile,
        ...(incomingState.profile || {}),
        curatorName: incomingState.profile?.curatorName || workspace.profile.curatorName || actor.name,
        curatorRole: `Куратор группы ${group}`,
      },
      yearPlan: Array.isArray(incomingState.yearPlan) ? incomingState.yearPlan : workspace.yearPlan,
      materials: Array.isArray(incomingState.materials) ? incomingState.materials : workspace.materials,
      curatorRecords: incomingState.groupWorkspaces?.[group]?.curatorRecords || workspace.curatorRecords,
      deletedMaterialIds: Array.isArray(incomingState.deletedMaterialIds)
        ? incomingState.deletedMaterialIds
        : workspace.deletedMaterialIds,
      deletedMaterialFileHrefs: Array.isArray(incomingState.deletedMaterialFileHrefs)
        ? incomingState.deletedMaterialFileHrefs
        : workspace.deletedMaterialFileHrefs,
    }, group);

    return {
      ...currentState,
      students: mergeById(currentState.students, incomingStudents),
      events: mergeById(currentState.events, incomingEvents),
      entries: mergeById(currentState.entries, incomingEntries),
      messages: mergeChatMessages(currentState.messages, incomingState.messages, actor, incomingState.chatClearRequests),
      groupWorkspaces: {
        ...(currentState.groupWorkspaces || {}),
        [group]: nextWorkspace,
      },
    };
  }
  return {
    ...currentState,
    ...incomingState,
    preferences: {
      ...(currentState.preferences || {}),
      ...(incomingState.preferences || {}),
    },
    profile: {
      ...(currentState.profile || {}),
      ...(incomingState.profile || {}),
    },
    accounts: Array.isArray(currentState.accounts) ? currentState.accounts : [],
    students: mergeById(currentState.students, incomingState.students),
    events: mergeById(currentState.events, incomingState.events),
    entries: mergeById(currentState.entries, incomingState.entries),
    messages: mergeChatMessages(currentState.messages, incomingState.messages, actor, incomingState.chatClearRequests),
    yearPlan: Array.isArray(incomingState.yearPlan)
      ? incomingState.yearPlan.map(normalizeYearPlanMonth)
      : (currentState.yearPlan || defaultYearPlan()),
    materials: Array.isArray(incomingState.materials)
      ? incomingState.materials.map(normalizeMaterialSection).filter((material) => material.id && material.title)
      : (Array.isArray(currentState.materials) ? currentState.materials : []),
    groupWorkspaces: incomingState.groupWorkspaces && typeof incomingState.groupWorkspaces === "object"
      ? normalizeGroupWorkspaces(incomingState.groupWorkspaces, currentState.groupWorkspaces?.[DEFAULT_GROUP] || {})
      : (currentState.groupWorkspaces || {}),
    deletedMaterialIds: Array.isArray(incomingState.deletedMaterialIds)
      ? normalizeStringList(incomingState.deletedMaterialIds)
      : normalizeStringList(currentState.deletedMaterialIds),
    deletedMaterialFileHrefs: Array.isArray(incomingState.deletedMaterialFileHrefs)
      ? normalizeStringList(incomingState.deletedMaterialFileHrefs)
      : normalizeStringList(currentState.deletedMaterialFileHrefs),
  };
}

function normalizeAccountRole(role) {
  return ACCOUNT_ROLES.includes(role) ? role : "student";
}

function accountIdFromUserId(userId) {
  return `acc-${String(userId || "").trim()}`;
}

function normalizeAccount(account = {}) {
  const id = String(account.id || "");
  const isDemo = Boolean(account.isDemo || isDefaultAccountId(id));
  const role = id === "acc-college-admin" ? "college_admin" : normalizeAccountRole(account.role);
  const defaultAccount = DEFAULT_ACCOUNTS.find((item) => item.id === id);

  return {
    id,
    userId: String(account.userId || ""),
    role,
    name: String(defaultAccount?.name || account.name || "Без имени"),
    email: String(defaultAccount?.email || account.email || ""),
    password: "",
    linkedStudentId: role === "student" ? String(account.linkedStudentId || "") : "",
    group: String(defaultAccount?.group || account.group || "").trim(),
    isActive: account.isActive !== false,
    source: String(account.source || (isDemo ? "demo" : "registered")),
    isDemo,
    createdAt: String(account.createdAt || ""),
  };
}

function defaultDemoAccounts() {
  return DEFAULT_ACCOUNTS.map((account) => normalizeAccount({
    ...account,
    source: "demo",
    isDemo: true,
    isActive: true,
    createdAt: "",
  }));
}

function hasConflictingDemoEmail(email, exceptAccountId = "") {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  return defaultDemoAccounts().some((account) =>
    account.id !== exceptAccountId &&
    String(account.email || "").trim().toLowerCase() === normalizedEmail
  );
}

function accountFromUserRow(row = {}) {
  return normalizeAccount({
    id: accountIdFromUserId(row.id),
    userId: row.id,
    role: row.role,
    name: row.name,
    email: row.email,
    linkedStudentId: row.linked_student_id,
    group: row.group_name,
    isActive: Boolean(row.is_active),
    source: "registered",
    isDemo: false,
    createdAt: row.created_at,
  });
}

function mergeAccountsById(...lists) {
  const merged = new Map();
  lists.flat().forEach((account) => {
    if (!account?.id) {
      return;
    }
    merged.set(String(account.id), normalizeAccount(account));
  });
  return Array.from(merged.values());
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
    id: String(material.id || makeMaterialSectionId(material.title || "section")).trim(),
    tone: ["blue", "green", "yellow"].includes(material.tone) ? material.tone : "blue",
    title: String(material.title || "Новый раздел").trim(),
    subtitle: String(material.subtitle || "").trim(),
    description: String(material.description || "").trim(),
    files,
    uploadedAt: String(material.uploadedAt || ""),
  };
}

function normalizeGroupName(value = "") {
  return String(value || "").trim().replace(/\s+/g, " ");
}

function normalizeCuratorRecords(records = {}) {
  if (!records || typeof records !== "object" || Array.isArray(records)) {
    return {};
  }
  try {
    return JSON.parse(JSON.stringify(records));
  } catch {
    return {};
  }
}

function normalizeGroupWorkspace(workspace = {}, group = DEFAULT_GROUP, fallback = {}) {
  const normalizedGroup = normalizeGroupName(group) || DEFAULT_GROUP;
  const profile = workspace.profile || fallback.profile || {};
  const sourceYearPlan = Array.isArray(workspace.yearPlan)
    ? workspace.yearPlan
    : Array.isArray(fallback.yearPlan) ? fallback.yearPlan : defaultYearPlan();
  const sourceMaterials = Array.isArray(workspace.materials)
    ? workspace.materials
    : Array.isArray(fallback.materials) ? fallback.materials : [];
  return {
    group: normalizedGroup,
    profile: {
      collegeName: String(profile.collegeName || "SCM College"),
      curatorName: String(profile.curatorName || ""),
      curatorRole: String(profile.curatorRole || `Куратор группы ${normalizedGroup}`),
      semester: String(profile.semester || "2025-2026 учебный год"),
      reportNote: String(profile.reportNote || ""),
    },
    yearPlan: sourceYearPlan.map(normalizeYearPlanMonth),
    materials: sourceMaterials.map(normalizeMaterialSection).filter((material) => material.id && material.title),
    curatorRecords: normalizeCuratorRecords(workspace.curatorRecords || fallback.curatorRecords),
    deletedMaterialIds: normalizeStringList(workspace.deletedMaterialIds || fallback.deletedMaterialIds),
    deletedMaterialFileHrefs: normalizeStringList(workspace.deletedMaterialFileHrefs || fallback.deletedMaterialFileHrefs),
  };
}

function normalizeGroupWorkspaces(input = {}, defaultWorkspace = {}) {
  const workspaces = {};
  if (input && typeof input === "object" && !Array.isArray(input)) {
    Object.entries(input).forEach(([group, workspace]) => {
      const normalizedGroup = normalizeGroupName(group);
      if (normalizedGroup && normalizedGroup !== GROUP_SCOPE_ALL && normalizedGroup !== EVENT_GROUP_ALL) {
        workspaces[normalizedGroup] = normalizeGroupWorkspace(workspace, normalizedGroup);
      }
    });
  }
  if (!workspaces[DEFAULT_GROUP]) {
    workspaces[DEFAULT_GROUP] = normalizeGroupWorkspace(defaultWorkspace, DEFAULT_GROUP, defaultWorkspace);
  }
  return workspaces;
}

function ensureGroupWorkspace(currentState, group, options = {}) {
  const normalizedGroup = normalizeGroupName(group);
  if (!normalizedGroup || normalizedGroup === GROUP_SCOPE_ALL || normalizedGroup === EVENT_GROUP_ALL) {
    throw new Error("Некорректное название группы.");
  }
  currentState.groupWorkspaces = currentState.groupWorkspaces && typeof currentState.groupWorkspaces === "object"
    ? currentState.groupWorkspaces
    : {};
  if (!currentState.groupWorkspaces[normalizedGroup]) {
    const isDefaultGroup = normalizedGroup === DEFAULT_GROUP;
    currentState.groupWorkspaces[normalizedGroup] = normalizeGroupWorkspace({
      profile: {
        collegeName: currentState.profile?.collegeName || "SCM College",
        curatorName: options.curatorName || (isDefaultGroup ? currentState.profile?.curatorName : ""),
        curatorRole: `Куратор группы ${normalizedGroup}`,
        semester: currentState.profile?.semester || "2025-2026 учебный год",
        reportNote: isDefaultGroup ? currentState.profile?.reportNote || "" : "",
      },
      yearPlan: isDefaultGroup && Array.isArray(currentState.yearPlan) ? currentState.yearPlan : defaultYearPlan(),
      materials: isDefaultGroup && Array.isArray(currentState.materials) ? currentState.materials : [],
      deletedMaterialIds: isDefaultGroup ? currentState.deletedMaterialIds : [],
      deletedMaterialFileHrefs: isDefaultGroup ? currentState.deletedMaterialFileHrefs : [],
    }, normalizedGroup);
  } else if (options.curatorName && options.updateCurator === true) {
    currentState.groupWorkspaces[normalizedGroup].profile.curatorName = String(options.curatorName);
    currentState.groupWorkspaces[normalizedGroup].profile.curatorRole = `Куратор группы ${normalizedGroup}`;
  }
  return currentState.groupWorkspaces[normalizedGroup];
}

function getKnownGroups(currentState = {}) {
  return [...new Set([
    DEFAULT_GROUP,
    ...(currentState.students || []).map((student) => student.group),
    ...(currentState.events || []).map((eventItem) => eventItem.group),
    ...(currentState.accounts || []).map((account) => account.group),
    ...Object.keys(currentState.groupWorkspaces || {}),
  ]
    .map(normalizeGroupName)
    .filter((group) => group && group !== GROUP_SCOPE_ALL && group !== EVENT_GROUP_ALL))];
}

function normalizeStringList(list) {
  return Array.isArray(list)
    ? [...new Set(list.map((item) => String(item || "").trim()).filter(Boolean))]
    : [];
}

function normalizeState(input = {}) {
  const defaults = seedState();
  const profile = {
    collegeName: input?.profile?.collegeName || defaults.profile.collegeName,
    curatorName: migrateCuratorName(input?.profile?.curatorName || defaults.profile.curatorName),
    curatorRole: input?.profile?.curatorRole || defaults.profile.curatorRole,
    semester: input?.profile?.semester || defaults.profile.semester,
    reportNote: input?.profile?.reportNote || defaults.profile.reportNote,
  };
  const accounts = mergeAccountsById(
    defaultDemoAccounts(),
    Array.isArray(input?.accounts) ? input.accounts : [],
    dbGetAllUsersRaw().map(accountFromUserRow)
  );
  const yearPlan = Array.isArray(input?.yearPlan) ? input.yearPlan.map(normalizeYearPlanMonth) : defaultYearPlan();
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
  accounts.filter((account) => account.role === "curator" && account.group).forEach((account) => {
    const group = normalizeGroupName(account.group);
    if (!groupWorkspaces[group]) {
      groupWorkspaces[group] = normalizeGroupWorkspace({
        profile: {
          collegeName: profile.collegeName,
          curatorName: account.name,
          curatorRole: `Куратор группы ${group}`,
          semester: profile.semester,
          reportNote: "",
        },
        yearPlan: defaultYearPlan(),
        materials: [],
      }, group);
    }
  });
  return {
    demoRevision: Number(input?.demoRevision || 0),
    preferences: {
      language: LANGUAGES.includes(input?.preferences?.language) ? input.preferences.language : defaults.preferences.language,
      theme: THEMES.includes(input?.preferences?.theme) ? input.preferences.theme : defaults.preferences.theme,
    },
    session: {
      accountId: "",
    },
    profile,
    accounts,
    students: Array.isArray(input?.students) ? input.students.map(normalizeStudent) : defaults.students,
    events: Array.isArray(input?.events) ? input.events.map(normalizeEvent) : defaults.events,
    entries: Array.isArray(input?.entries) ? input.entries.map(normalizeEntry) : defaults.entries,
    messages: Array.isArray(input?.messages)
      ? input.messages.map(normalizeMessage).filter((message) => message.studentId && chatMessageHasPayload(message))
      : [],
    yearPlan,
    materials,
    groupWorkspaces,
    deletedMaterialIds: normalizeStringList(input?.deletedMaterialIds),
    deletedMaterialFileHrefs: normalizeStringList(input?.deletedMaterialFileHrefs),
  };
}

function defaultYearPlan() {
  return ["Сентябрь","Октябрь","Ноябрь","Декабрь","Январь","Февраль","Март","Апрель","Май","Июнь"]
    .map(month => ({ month, goals: "", tasks: "", result: "", done: false }));
}
function normalizeYearPlanMonth(m = {}) {
  return { month: String(m.month||""), goals: String(m.goals||""), tasks: String(m.tasks||""), result: String(m.result||""), done: Boolean(m.done) };
}

function normalizeStudent(student = {}) {
  const seeded = LINKED_STUDENT_DEFAULTS[String(student.id || "")] || null;
  const personalFile = getPersonalFileDefaults(student.id);
  const care = getStudentCareDefaults(student.id);
  const rawAccountingStatus = student.accountingStatus === "prevention" ? "city" : student.accountingStatus;
  const rawRegistrationType = ["rural", "nonresident"].includes(student.registrationType || student.residenceType)
    ? "nonresident"
    : (student.registrationType || student.residenceType);
  const rawOrphanStatus = student.orphanStatus === "orphan" ? "care" : student.orphanStatus;
  return {
    id: String(student.id || makeId("student")),
    name: String(student.name || seeded?.name || "Без имени"),
    group: String(student.group || DEFAULT_GROUP),
    curator: migrateCuratorName(student.curator || DEFAULT_CURATOR_NAME),
    phone: String(student.phone || seeded?.phone || ""),
    parentContact: String(student.parentContact || ""),
    email: String(student.email || seeded?.email || ""),
    birthDate: normalizeDate(student.birthDate),
    fileNumber: String(student.fileNumber || ""),
    fileStatus: ["open", "work", "archive"].includes(student.fileStatus) ? student.fileStatus : "open",
    personalFileName: String(student.personalFileName || personalFile.personalFileName),
    personalFileUrl: String(student.personalFileUrl || personalFile.personalFileUrl),
    address: String(student.address || seeded?.address || ""),
    status: ["active", "support", "monitoring"].includes(student.status) ? student.status : (seeded?.status || "active"),
    risk: ["low", "medium", "high"].includes(student.risk) ? student.risk : (seeded?.risk || "low"),
    note: String(student.note || seeded?.note || ""),
    accountingStatus: ACCOUNTING_STATUSES.includes(rawAccountingStatus) ? rawAccountingStatus : (care.accountingStatus || "none"),
    remarks2526: String(student.remarks2526 || student.remarks || care.remarks2526 || ""),
    familyStatus: FAMILY_STATUSES.includes(student.familyStatus) ? student.familyStatus : (care.familyStatus || "standard"),
    healthStatus: HEALTH_STATUSES.includes(student.healthStatus) ? student.healthStatus : (care.healthStatus || "standard"),
    registrationType: REGISTRATION_TYPES.includes(rawRegistrationType) ? rawRegistrationType : (care.registrationType || "urban"),
    orphanStatus: ORPHAN_STATUSES.includes(rawOrphanStatus) ? rawOrphanStatus : (care.orphanStatus || "none"),
    customInfo: String(student.customInfo || student.extraInfo || care.customInfo || ""),
  };
}

function normalizeEvent(eventItem = {}) {
  return {
    id: String(eventItem.id || makeId("event")),
    title: String(eventItem.title || "Без названия"),
    group: String(eventItem.group || DEFAULT_GROUP),
    category: String(eventItem.category || "culture"),
    date: normalizeDate(eventItem.date) || currentDate(),
    owner: migrateCuratorName(eventItem.owner || DEFAULT_CURATOR_NAME),
    status: ["planned", "in_progress", "completed"].includes(eventItem.status) ? eventItem.status : "planned",
    participants: Number(eventItem.participants || 0),
    description: String(eventItem.description || ""),
  };
}

function normalizeEntry(entry = {}) {
  const type = entry.type === "violation" ? "violation" : "achievement";
  return {
    id: String(entry.id || makeId("entry")),
    studentId: String(entry.studentId || ""),
    eventId: String(entry.eventId || ""),
    type,
    category: String(entry.category || (type === "violation" ? "other" : "science")),
    description: String(entry.description || ""),
    measure: String(entry.measure || ""),
    points: Number(entry.points || 0),
    date: normalizeDate(entry.date) || currentDate(),
  };
}

function normalizeMessage(message = {}) {
  const rawChannel = String(message.channel || "").trim();
  const channel = ["curator", "admin"].includes(rawChannel) || isStudentChatChannel(rawChannel)
    ? rawChannel
    : "curator";
  return {
    id: String(message.id || makeId("message")),
    channel,
    studentId: String(message.studentId || "").trim(),
    fromAccountId: String(message.fromAccountId || "").trim(),
    fromRole: ACCOUNT_ROLES.includes(message.fromRole) ? message.fromRole : "student",
    fromName: String(message.fromName || "").trim(),
    text: String(message.text || "").trim(),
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

function normalizeDate(value) {
  if (!value) {
    return "";
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(value))) {
    return String(value);
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return "";
  }
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const day = String(parsed.getDate()).padStart(2, "0");
  return `${parsed.getFullYear()}-${month}-${day}`;
}

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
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

function normalizeComparableText(value) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

function findMatchingStudent(students = [], options = {}) {
  const linkedStudentId = String(options.linkedStudentId || "").trim();
  if (linkedStudentId) {
    const byId = students.find((student) => String(student.id || "") === linkedStudentId);
    if (byId) {
      return byId;
    }
  }

  const email = normalizeComparableText(options.email);
  if (email) {
    const byEmail = students.find(
      (student) => normalizeComparableText(student.email) === email
    );
    if (byEmail) {
      return byEmail;
    }
  }

  const name = normalizeComparableText(options.name);
  if (!name) {
    return null;
  }

  const group = normalizeComparableText(options.group);
  return students.find((student) => {
    if (normalizeComparableText(student.name) !== name) {
      return false;
    }
    return !group || normalizeComparableText(student.group) === group;
  }) || null;
}

function resolveLinkedStudentId(currentState, userLike = {}) {
  if (userLike.role !== "student") {
    return "";
  }

  const matchedStudent = findMatchingStudent(currentState.students, {
    linkedStudentId: userLike.linked_student_id || userLike.linkedStudentId || "",
    email: userLike.email,
    name: userLike.name,
    group: userLike.group_name || userLike.group || "",
  });

  return String(
    matchedStudent?.id ||
    userLike.linked_student_id ||
    userLike.linkedStudentId ||
    userLike.id ||
    ""
  );
}

function migrateCuratorName(value) {
  const normalized = String(value || "").trim();
  if (!normalized || LEGACY_CURATOR_NAMES.includes(normalized)) {
    return DEFAULT_CURATOR_NAME;
  }
  return normalized;
}

function ensureStudentRecord(students = [], options = {}) {
  const studentId = String(options.id || "").trim();
  if (!studentId) {
    return { students, changed: false };
  }

  const index = students.findIndex((student) => String(student.id || "") === studentId);
  if (index === -1) {
    return {
      students: [
        ...students,
        makeStudent(studentId, options.name, options.group || DEFAULT_GROUP, {
          email: options.email,
          status: "active",
          risk: "low",
          note: "Аккаунт создан администратором.",
        }),
      ],
      changed: true,
    };
  }

  const currentStudent = students[index];
  const nextStudent = normalizeStudent({
    ...currentStudent,
    name: currentStudent.name || options.name,
    group: currentStudent.group || options.group || DEFAULT_GROUP,
    email: options.email || currentStudent.email,
  });

  if (JSON.stringify(currentStudent) === JSON.stringify(nextStudent)) {
    return { students, changed: false };
  }

  const nextStudents = [...students];
  nextStudents[index] = nextStudent;
  return { students: nextStudents, changed: true };
}

function isDefaultAccountId(accountId) {
  return DEFAULT_ACCOUNTS.some((account) => account.id === accountId);
}

function getLinkedAccountsForStudent(currentState, student = {}) {
  const studentId = String(student.id || "");
  const studentEmail = String(student.email || "").trim().toLowerCase();
  return currentState.accounts.filter((account) => {
    if (account.linkedStudentId === studentId) {
      return true;
    }
    return Boolean(studentEmail && account.email && account.email.toLowerCase() === studentEmail);
  });
}

function getStudentEntriesForRisk(currentState, studentId) {
  return (currentState.entries || []).filter((entry) => String(entry.studentId || "") === String(studentId || ""));
}

function evaluateStudentRisk(currentState, student = {}) {
  const entries = getStudentEntriesForRisk(currentState, student.id);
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
    reasons.push("Сильный отрицательный баланс в журнале");
  } else if (balance < 0) {
    score += 2;
    reasons.push("Отрицательный баланс в журнале");
  }

  if (violations >= 3) {
    score += 3;
    reasons.push("Зафиксировано много нарушений");
  } else if (violations >= 1) {
    score += 1;
    reasons.push("Есть дисциплинарные нарушения");
  }

  if (student.status === "support") {
    score += 2;
    reasons.push("Статус сопровождения требует внимания");
  } else if (student.status === "monitoring") {
    score += 1;
    reasons.push("Студент находится на контроле");
  }

  if (allContacts === 0) {
    score += 1;
    reasons.push("Контакты не заполнены");
  } else if (directContacts === 0) {
    score += 1;
    reasons.push("Не хватает прямых контактов студента или родителя");
  }

  if (!hasPersonalFile) {
    score += 1;
    reasons.push("Нет данных по личному делу");
  }

  if (achievements === 0 && violations > 0) {
    score += 1;
    reasons.push("Нет положительной динамики по записям");
  }

  if (!entries.length && student.status !== "active") {
    score += 1;
    reasons.push("Недостаточно записей для оценки динамики");
  }

  return {
    level: score >= 6 ? "high" : score >= 3 ? "medium" : "low",
    score,
    reasons: [...new Set(reasons)],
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

async function handleApiRequest(request, response, pathname) {
  if (pathname === "/api/health" && request.method === "GET") {
    respondJson(response, 200, { ok: true });
    return;
  }

  if (pathname === "/api/bootstrap" && request.method === "GET") {
    respondJson(response, 200, { state: buildBootstrapState(readState()) });
    return;
  }

  if (pathname === "/api/state" && request.method === "GET") {
    const currentState = readState();
    const actor = getActorForStateRequest(request, currentState);
    if (!actor) {
      respondJson(response, 401, { error: "Требуется вход в систему." });
      return;
    }
    respondJson(response, 200, { state: buildStateForActor(currentState, actor) });
    return;
  }

  if (pathname === "/api/auth/login" && request.method === "POST") {
    let body;
    try {
      body = await readJsonBody(request);
    } catch {
      respondJson(response, 400, { error: "Некорректный JSON." });
      return;
    }
    const currentState = readState();
    const account = currentState.accounts.find((item) => item.id === body.accountId);
    if (!account) {
      respondJson(response, 404, { error: "Аккаунт не найден." });
      return;
    }
    if (!isDefaultAccountId(account.id)) {
      respondJson(response, 403, { error: "Быстрый вход доступен только для демо-профилей." });
      return;
    }
    if (account.isActive === false) {
      respondJson(response, 403, { error: "Демо-профиль временно недоступен." });
      return;
    }
    const sid = createDemoSession(account.id);
    setSessionCookie(response, sid);
    respondJson(response, 200, {
      ok: true,
      account: sanitizeAccount(account),
    });
    return;
  }

  if (pathname === "/api/state" && request.method === "PUT") {
    const currentState = readState();
    const actor = getActorFromRequest(request, currentState);
    if (!actor || !["student", "curator", "admin"].includes(actor.role)) {
      respondJson(response, 403, { error: "Сохранять данные может только куратор или администратор." });
      return;
    }

    let body;
    try {
      body = await readJsonBody(request);
    } catch {
      respondJson(response, 400, { error: "Некорректный JSON." });
      return;
    }
    if (!body?.state || typeof body.state !== "object") {
      respondJson(response, 400, { error: "Требуется объект состояния." });
      return;
    }

    if (
      actor.role !== "student" &&
      Array.isArray(currentState.students) &&
      currentState.students.length > 0 &&
      Array.isArray(body.state.students) &&
      body.state.students.length === 0
    ) {
      respondJson(response, 409, {
        error: "Защита данных: нельзя сохранить пустой список студентов поверх заполненной базы.",
      });
      return;
    }

    const nextState = writeState(mergeStateForSave(currentState, body.state, actor));
    respondJson(response, 200, { ok: true, state: buildStateForActor(nextState, actor) });
    return;
  }

  if (pathname === "/api/materials" && request.method === "POST") {
    await handleUploadMaterialSection(request, response);
    return;
  }

  const materialSectionMatch = pathname.match(/^\/api\/materials\/([^/]+)$/);
  if (materialSectionMatch && request.method === "DELETE") {
    await handleDeleteMaterialSection(request, response, decodeURIComponent(materialSectionMatch[1]));
    return;
  }

  const materialFileMatch = pathname.match(/^\/api\/materials\/([^/]+)\/files$/);
  if (materialFileMatch && request.method === "DELETE") {
    await handleDeleteMaterialFile(request, response, decodeURIComponent(materialFileMatch[1]));
    return;
  }

  if (pathname === "/api/reset-demo" && request.method === "POST") {
    const currentState = readState();
    const actor = getActorFromRequest(request, currentState);
    if (!actor || (actor.role !== "curator" && actor.role !== "admin")) {
      respondJson(response, 403, { error: "Сбрасывать демо-данные может только куратор или администратор." });
      return;
    }

    writeState(seedState());
    ensureDeputyDemoData();
    applyProjectDemoRevision();
    const nextState = readState();
    respondJson(response, 200, { ok: true, state: nextState });
    return;
  }

  if (pathname === "/api/admin/users" && request.method === "GET") { await handleAdminGetUsers(request, response); return; }
  if (pathname === "/api/admin/stats"  && request.method === "GET") { await handleAdminGetStats(request, response);  return; }
  if (pathname === "/api/admin/accounts" && request.method === "GET") { await handleAdminGetAccounts(request, response); return; }
  if (pathname === "/api/admin/accounts" && request.method === "POST") { await handleAdminCreateAccount(request, response); return; }
  if (pathname === "/api/ai/student-summary" && request.method === "POST") {
    await handleAiStudentSummary(request, response);
    return;
  }
  if (pathname === "/api/ai/group-report" && request.method === "POST") {
    await handleAiGroupReport(request, response);
    return;
  }

  // ── Новые маршруты авторизации ────────────────────────────────────────────
  if (pathname === "/api/auth/register" && request.method === "POST") {
    await handleRegister(request, response);
    return;
  }

  if (pathname === "/api/auth/login-password" && request.method === "POST") {
    await handleLoginPassword(request, response);
    return;
  }

  if (pathname === "/api/auth/logout" && request.method === "POST") {
    handleLogout(request, response);
    return;
  }

  if (pathname === "/api/auth/me" && request.method === "GET") {
    handleMe(request, response);
    return;
  }

  if (pathname === "/api/auth/users" && request.method === "GET") {
    handleGetUsers(request, response);
    return;
  }

  const adminAccountMatch = pathname.match(/^\/api\/admin\/accounts\/([^/]+)$/);
  if (adminAccountMatch && request.method === "PATCH") {
    await handleAdminUpdateAccount(request, response, decodeURIComponent(adminAccountMatch[1]));
    return;
  }
  if (adminAccountMatch && request.method === "DELETE") {
    await handleAdminDeleteAccount(request, response, decodeURIComponent(adminAccountMatch[1]));
    return;
  }

  const deleteAccountMatch = pathname.match(/^\/api\/accounts\/([^/]+)$/);
  if (deleteAccountMatch && request.method === "DELETE") {
    await handleAdminDeleteAccount(request, response, decodeURIComponent(deleteAccountMatch[1]));
    return;
  }

  const deleteStudentMatch = pathname.match(/^\/api\/students\/([^/]+)$/);
  if (deleteStudentMatch && request.method === "DELETE") {
    await handleDeleteStudent(request, response, decodeURIComponent(deleteStudentMatch[1]));
    return;
  }

  respondJson(response, 404, { error: "Маршрут не найден." });
}

function getHeaderActorFromRequest(request, currentState) {
  const actorId = request.headers["x-account-id"];
  const actor = currentState.accounts.find((item) => item.id === actorId) || null;
  if (!actor) {
    return null;
  }
  return actor.isActive === false ? null : actor;
}

function getActorFromRequest(request, currentState) {
  const sessionActor = getActorFromSession(request, currentState);
  if (!sessionActor) {
    return null;
  }

  const headerActor = getHeaderActorFromRequest(request, currentState);
  if (!headerActor) {
    return sessionActor;
  }

  return headerActor.id === sessionActor.id ? sessionActor : null;
}

function sanitizeAccount(account) {
  return {
    id: account.id,
    role: account.role,
    name: account.name,
    email: account.email,
    linkedStudentId: account.linkedStudentId,
    group: account.group,
    isActive: account.isActive !== false,
    source: account.source || (isDefaultAccountId(account.id) ? "demo" : "registered"),
  };
}

function buildBootstrapState(currentState = readState()) {
  const demoAccounts = defaultDemoAccounts();
  const linkedStudentIds = [...new Set(
    demoAccounts
      .map((account) => String(account.linkedStudentId || "").trim())
      .filter(Boolean)
  )];

  return {
    preferences: { ...(currentState.preferences || {}) },
    session: { accountId: "" },
    profile: { ...(currentState.profile || {}) },
    accounts: demoAccounts,
    students: (currentState.students || [])
      .filter((student) => linkedStudentIds.includes(String(student.id || "").trim()))
      .map((student) => ({
        id: student.id,
        name: student.name,
        group: student.group,
        email: student.email,
      })),
    events: [],
    entries: [],
    messages: [],
    yearPlan: defaultYearPlan(),
  };
}

function buildStateForActor(currentState, actor) {
  if (!actor) {
    return buildBootstrapState(currentState);
  }

  if (actor.role === "curator") {
    const group = normalizeGroupName(actor.group) || DEFAULT_GROUP;
    const workspace = currentState.groupWorkspaces?.[group]
      ? normalizeGroupWorkspace(currentState.groupWorkspaces[group], group)
      : normalizeGroupWorkspace({
          profile: {
            collegeName: currentState.profile?.collegeName || "SCM College",
            curatorName: actor.name,
            curatorRole: `Куратор группы ${group}`,
            semester: currentState.profile?.semester || "2025-2026 учебный год",
            reportNote: "",
          },
          yearPlan: defaultYearPlan(),
          materials: [],
        }, group);
    const students = (currentState.students || []).filter((student) => student.group === group);
    const studentIds = new Set(students.map((student) => String(student.id)));
    const events = (currentState.events || []).filter((eventItem) => eventItem.group === group);
    const eventIds = new Set(events.map((eventItem) => String(eventItem.id)));
    return {
      preferences: { ...(currentState.preferences || {}) },
      session: { accountId: "" },
      profile: {
        ...workspace.profile,
        curatorName: actor.name || workspace.profile.curatorName,
        curatorRole: `Куратор группы ${group}`,
      },
      accounts: mergeAccountsById(defaultDemoAccounts(), [actor]),
      students,
      events,
      entries: (currentState.entries || []).filter((entry) =>
        studentIds.has(String(entry.studentId)) && (!entry.eventId || eventIds.has(String(entry.eventId)))
      ),
      messages: (currentState.messages || []).filter((message) =>
        studentIds.has(String(message.studentId || "")) || String(message.fromAccountId || "") === String(actor.id)
      ),
      yearPlan: workspace.yearPlan,
      materials: workspace.materials,
      deletedMaterialIds: workspace.deletedMaterialIds,
      deletedMaterialFileHrefs: workspace.deletedMaterialFileHrefs,
      groupWorkspaces: { [group]: workspace },
    };
  }

  if (actor.role !== "student") {
    return currentState;
  }

  const linkedStudentId = String(actor.linkedStudentId || "").trim();
  const linkedStudent = (currentState.students || []).find((student) => String(student.id || "") === linkedStudentId) || null;
  const group = linkedStudent?.group || actor.group || DEFAULT_GROUP;
  const workspace = currentState.groupWorkspaces?.[group]
    ? normalizeGroupWorkspace(currentState.groupWorkspaces[group], group)
    : normalizeGroupWorkspace({ profile: currentState.profile, yearPlan: defaultYearPlan(), materials: [] }, group);

  return {
    preferences: { ...(currentState.preferences || {}) },
    session: { accountId: "" },
    profile: { ...workspace.profile },
    accounts: mergeAccountsById(defaultDemoAccounts(), [actor]),
    students: linkedStudent
      ? (currentState.students || []).filter((student) => student.group === group)
      : [],
    events: (currentState.events || []).filter((eventItem) => eventItem.group === group),
    entries: (currentState.entries || []).filter((entry) => entry.studentId === linkedStudentId),
    messages: (currentState.messages || []).filter((message) =>
      message.studentId === linkedStudentId ||
      (isStudentChatChannel(message.channel) && parseStudentChatChannel(message.channel).includes(linkedStudentId))
    ),
    yearPlan: workspace.yearPlan,
    groupWorkspaces: { [group]: workspace },
  };
}

function makeMaterialSectionId(title = "") {
  const slug = String(title || "")
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase()
    .slice(0, 32) || "section";
  return `${slug}-${Date.now().toString(36)}-${crypto.randomBytes(3).toString("hex")}`;
}

function getSafeOriginalFileName(fileName = "", index = 0) {
  const baseName = path.basename(String(fileName || `file-${index + 1}`)).trim();
  return (baseName || `file-${index + 1}`).replace(/[<>:"/\\|?*\x00-\x1F]/g, "_");
}

function safeStoredExtension(fileName = "", mimeType = "") {
  const extension = path.extname(fileName).toLowerCase();
  if (/^\.[a-z0-9]{1,10}$/.test(extension)) {
    return extension;
  }
  const fallbackByMime = {
    "application/pdf": ".pdf",
    "application/zip": ".zip",
    "text/plain": ".txt",
    "text/csv": ".csv",
    "application/msword": ".doc",
    "application/vnd.ms-excel": ".xls",
    "application/vnd.ms-powerpoint": ".ppt",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": ".xlsx",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation": ".pptx",
    "image/png": ".png",
    "image/jpeg": ".jpg",
  };
  return fallbackByMime[String(mimeType || "").toLowerCase()] || ".bin";
}

function getMaterialFileType(fileName = "", mimeType = "") {
  const extension = path.extname(fileName).replace(".", "").trim().toUpperCase();
  if (extension) {
    return extension;
  }
  const mimeTail = String(mimeType || "").split("/").pop();
  return mimeTail ? mimeTail.toUpperCase().slice(0, 8) : "FILE";
}

function decodeUploadedFile(file = {}) {
  if (Buffer.isBuffer(file.buffer)) {
    return file.buffer;
  }
  const raw = String(file.dataUrl || file.content || "");
  const base64 = raw.includes(",") ? raw.split(",").pop() : raw;
  if (!base64) {
    throw new Error("Файл пустой или поврежден.");
  }
  return Buffer.from(base64, "base64");
}

async function handleUploadMaterialSection(request, response) {
  const currentState = readState();
  const actor = getActorFromRequest(request, currentState);
  if (!actor || !["curator", "admin"].includes(actor.role)) {
    respondJson(response, 403, { error: "Загружать разделы учебной части может только куратор или администратор." });
    return;
  }

  let body;
  try {
    body = await readMaterialUploadBody(request);
  } catch {
    respondJson(response, 400, { error: "Не удалось прочитать данные загрузки." });
    return;
  }

  const title = String(body?.title || "").trim();
  const requestedSectionId = String(body?.sectionId || "").trim();
  const uploadFiles = Array.isArray(body?.files) ? body.files : [];
  const targetGroup = getMaterialTargetGroup(request, actor, body?.group);
  let workspace;
  try {
    workspace = ensureGroupWorkspace(currentState, targetGroup, { curatorName: actor.role === "curator" ? actor.name : "" });
  } catch (error) {
    respondJson(response, 400, { error: error.message });
    return;
  }

  if (requestedSectionId && !/^[a-zA-Z0-9_-]{1,100}$/.test(requestedSectionId)) {
    respondJson(response, 400, { error: "Некорректный идентификатор раздела." });
    return;
  }
  if (!title) {
    respondJson(response, 400, { error: "Укажите название раздела." });
    return;
  }
  if (!uploadFiles.length) {
    respondJson(response, 400, { error: "Выберите хотя бы один файл." });
    return;
  }
  if (uploadFiles.length > MATERIAL_UPLOAD_MAX_FILES) {
    respondJson(response, 413, { error: `За один раз можно загрузить не больше ${MATERIAL_UPLOAD_MAX_FILES} файлов.` });
    return;
  }

  let decodedFiles;
  try {
    decodedFiles = uploadFiles.map((file, index) => {
      const originalName = getSafeOriginalFileName(file?.name, index);
      const buffer = decodeUploadedFile(file);
      if (!buffer.length || buffer.length > MATERIAL_UPLOAD_MAX_FILE_BYTES) {
        throw new Error(`Файл "${originalName}" превышает лимит 25 МБ или пустой.`);
      }
      return {
        originalName,
        mimeType: String(file?.type || "application/octet-stream"),
        buffer,
      };
    });
  } catch (error) {
    respondJson(response, 400, { error: error.message || "Не удалось прочитать файл." });
    return;
  }

  const existingMaterials = Array.isArray(workspace.materials)
    ? workspace.materials.map(normalizeMaterialSection)
    : [];
  const existingIndex = requestedSectionId
    ? existingMaterials.findIndex((material) => material.id === requestedSectionId)
    : -1;
  const existingMaterial = existingIndex >= 0 ? existingMaterials[existingIndex] : null;
  const sectionId = requestedSectionId || makeMaterialSectionId(title);
  const groupStorageKey = crypto.createHash("sha256").update(targetGroup).digest("hex").slice(0, 12);
  const sectionDir = path.join(MATERIAL_UPLOAD_DIR, groupStorageKey, sectionId);
  fs.mkdirSync(sectionDir, { recursive: true });

  const fileOffset = existingMaterial?.files?.length || 0;
  const savedFiles = decodedFiles.map((file, index) => {
    const storedName = `file-${String(fileOffset + index + 1).padStart(2, "0")}${safeStoredExtension(file.originalName, file.mimeType)}`;
    fs.writeFileSync(path.join(sectionDir, storedName), file.buffer);
    return {
      name: file.originalName,
      href: `${MATERIAL_UPLOAD_URL_PREFIX}/${groupStorageKey}/${sectionId}/${storedName}`,
      type: getMaterialFileType(file.originalName, file.mimeType),
      size: file.buffer.length,
    };
  });

  const tone = ["blue", "green", "yellow"][existingMaterials.length % 3];
  const material = normalizeMaterialSection({
    id: sectionId,
    tone: body?.tone || existingMaterial?.tone || tone,
    title,
    subtitle: String(body?.subtitle || existingMaterial?.subtitle || "").trim(),
    description: String(body?.description || existingMaterial?.description || "").trim(),
    files: [...(existingMaterial?.files || []), ...savedFiles],
    uploadedAt: new Date().toISOString(),
  });
  const nextMaterials = [...existingMaterials];
  if (existingIndex >= 0) {
    nextMaterials[existingIndex] = material;
  } else {
    nextMaterials.push(material);
  }
  workspace.materials = nextMaterials;
  applyGroupWorkspaceToState(currentState, targetGroup, workspace);
  const nextState = writeState(currentState);

  respondJson(response, 201, {
    ok: true,
    material,
    state: buildStateForActor(nextState, actor),
  });
}

function canManageMaterials(actor) {
  return actor && ["curator", "admin"].includes(actor.role);
}

function getMaterialTargetGroup(request, actor, requestedGroup = "") {
  if (actor?.role === "curator") {
    return normalizeGroupName(actor.group) || DEFAULT_GROUP;
  }
  const url = new URL(request.url || "/", `http://${request.headers.host || "127.0.0.1"}`);
  return normalizeGroupName(requestedGroup || url.searchParams.get("group") || DEFAULT_GROUP) || DEFAULT_GROUP;
}

function applyGroupWorkspaceToState(currentState, group, workspace) {
  const normalizedGroup = normalizeGroupName(group) || DEFAULT_GROUP;
  const normalizedWorkspace = normalizeGroupWorkspace(workspace, normalizedGroup);
  currentState.groupWorkspaces = {
    ...(currentState.groupWorkspaces || {}),
    [normalizedGroup]: normalizedWorkspace,
  };
  if (normalizedGroup === DEFAULT_GROUP) {
    currentState.profile = { ...normalizedWorkspace.profile };
    currentState.yearPlan = normalizedWorkspace.yearPlan;
    currentState.materials = normalizedWorkspace.materials;
    currentState.deletedMaterialIds = normalizedWorkspace.deletedMaterialIds;
    currentState.deletedMaterialFileHrefs = normalizedWorkspace.deletedMaterialFileHrefs;
  }
  return currentState;
}

function isSafeMaterialSectionId(sectionId = "") {
  return /^[a-zA-Z0-9_-]{1,100}$/.test(String(sectionId || ""));
}

function isUploadedMaterialHref(href = "") {
  const normalizedHref = String(href || "").replace(/\\/g, "/");
  return normalizedHref.startsWith(`${MATERIAL_UPLOAD_URL_PREFIX}/`) && !normalizedHref.includes("..");
}

function removeUploadedMaterialFile(href = "") {
  if (!isUploadedMaterialHref(href)) {
    return false;
  }
  const absolutePath = path.resolve(ROOT_DIR, href);
  const uploadRoot = path.resolve(MATERIAL_UPLOAD_DIR);
  if (!absolutePath.startsWith(uploadRoot)) {
    return false;
  }
  if (fs.existsSync(absolutePath) && fs.statSync(absolutePath).isFile()) {
    fs.unlinkSync(absolutePath);
    return true;
  }
  return false;
}

async function handleDeleteMaterialSection(request, response, sectionId) {
  const currentState = readState();
  const actor = getActorFromRequest(request, currentState);
  if (!canManageMaterials(actor)) {
    respondJson(response, 403, { error: "Удалять материалы может только куратор или администратор." });
    return;
  }
  if (!isSafeMaterialSectionId(sectionId)) {
    respondJson(response, 400, { error: "Некорректный идентификатор раздела." });
    return;
  }
  const targetGroup = getMaterialTargetGroup(request, actor);
  const workspace = ensureGroupWorkspace(currentState, targetGroup, { curatorName: actor.role === "curator" ? actor.name : "" });

  const existingMaterials = Array.isArray(workspace.materials)
    ? workspace.materials.map(normalizeMaterialSection)
    : [];
  const removedMaterials = existingMaterials.filter((material) => material.id === sectionId);
  removedMaterials.flatMap((material) => material.files || []).forEach((file) => {
    removeUploadedMaterialFile(file.href);
  });

  const nextDeletedIds = normalizeStringList([
    ...(workspace.deletedMaterialIds || []),
    sectionId,
  ]);
  workspace.materials = existingMaterials.filter((material) => material.id !== sectionId);
  workspace.deletedMaterialIds = nextDeletedIds;
  applyGroupWorkspaceToState(currentState, targetGroup, workspace);
  const nextState = writeState(currentState);

  respondJson(response, 200, {
    ok: true,
    state: buildStateForActor(nextState, actor),
    deleted: { sectionId },
  });
}

async function handleDeleteMaterialFile(request, response, sectionId) {
  const currentState = readState();
  const actor = getActorFromRequest(request, currentState);
  if (!canManageMaterials(actor)) {
    respondJson(response, 403, { error: "Удалять материалы может только куратор или администратор." });
    return;
  }
  if (!isSafeMaterialSectionId(sectionId)) {
    respondJson(response, 400, { error: "Некорректный идентификатор раздела." });
    return;
  }

  const url = new URL(request.url || "/", `http://${request.headers.host || "127.0.0.1"}`);
  const href = String(url.searchParams.get("href") || "").trim();
  if (!href) {
    respondJson(response, 400, { error: "Не указан файл для удаления." });
    return;
  }
  const targetGroup = getMaterialTargetGroup(request, actor, url.searchParams.get("group") || "");
  const workspace = ensureGroupWorkspace(currentState, targetGroup, { curatorName: actor.role === "curator" ? actor.name : "" });

  removeUploadedMaterialFile(href);
  const existingMaterials = Array.isArray(workspace.materials)
    ? workspace.materials.map(normalizeMaterialSection)
    : [];
  const nextMaterials = existingMaterials.map((material) => {
    if (material.id !== sectionId) {
      return material;
    }
    return {
      ...material,
      files: (material.files || []).filter((file) => file.href !== href),
    };
  });
  const nextDeletedFileHrefs = normalizeStringList([
    ...(workspace.deletedMaterialFileHrefs || []),
    href,
  ]);
  workspace.materials = nextMaterials;
  workspace.deletedMaterialFileHrefs = nextDeletedFileHrefs;
  applyGroupWorkspaceToState(currentState, targetGroup, workspace);
  const nextState = writeState(currentState);

  respondJson(response, 200, {
    ok: true,
    state: buildStateForActor(nextState, actor),
    deleted: { sectionId, href },
  });
}

async function handleAiStudentSummary(request, response) {
  const currentState = readState();
  const actor = getActorFromRequest(request, currentState);
  if (!actor || (actor.role !== "curator" && actor.role !== "college_admin")) {
    respondJson(response, 403, { error: "ИИ-анализ доступен только куратору и администрации колледжа." });
    return;
  }

  const aiProvider = getAiProvider();
  if (!aiProvider) {
    respondJson(response, 503, { error: AI_PROVIDER_MISSING_MESSAGE });
    return;
  }

  let body;
  try {
    body = await readJsonBody(request);
  } catch {
    respondJson(response, 400, { error: "Некорректный JSON" });
    return;
  }

  const studentId = String(body.studentId || "").trim();
  const student = currentState.students.find((item) => item.id === studentId);
  if (!student) {
    respondJson(response, 404, { error: "Студент не найден." });
    return;
  }
  if (actor.role === "curator" && normalizeGroupName(student.group) !== normalizeGroupName(actor.group)) {
    respondJson(response, 403, { error: "Куратор может анализировать только студентов своей группы." });
    return;
  }

  const context = buildAiStudentContext(currentState, student);
  const systemPrompt = [
    "Ты помощник куратора колледжа.",
    "Дай аккуратный педагогический анализ на русском языке.",
    "Не ставь диагнозы и не делай медицинских или юридических выводов.",
    "Опирайся только на переданные данные и явно отмечай, если данных недостаточно.",
    "Структура ответа: краткая характеристика, сильные стороны, риски, рекомендации куратору, план на 2 недели.",
  ].join(" ");
  const userPrompt = `Проанализируй студента по данным системы SCM:\n${JSON.stringify(context, null, 2)}`;

  try {
    const { analysis, modelUsed } = await callAiProvider(aiProvider, systemPrompt, userPrompt);
    respondJson(response, 200, {
      ok: true,
      model: modelUsed,
      student: { id: student.id, name: student.name, group: student.group },
      analysis: analysis || "ИИ не вернул текстовый ответ.",
    });
  } catch (error) {
    console.error("[AI]", error.message);
    respondJson(response, 502, { error: `Ошибка ИИ-провайдера (${aiProvider}): ${error.message}` });
  }
}

async function handleAiGroupReport(request, response) {
  const currentState = readState();
  const actor = getActorFromRequest(request, currentState);
  if (!actor || (actor.role !== "curator" && actor.role !== "college_admin")) {
    respondJson(response, 403, { error: "ИИ-отчет по группе доступен только куратору и администрации колледжа." });
    return;
  }

  const aiProvider = getAiProvider();
  if (!aiProvider) {
    respondJson(response, 503, { error: AI_PROVIDER_MISSING_MESSAGE });
    return;
  }

  let body;
  try {
    body = await readJsonBody(request);
  } catch {
    respondJson(response, 400, { error: "Некорректный JSON" });
    return;
  }

  const requestedGroup = actor.role === "curator"
    ? normalizeGroupName(actor.group)
    : String(body.group || GROUP_SCOPE_ALL).trim();
  const context = buildAiGroupReportContext(currentState, requestedGroup);
  if (!context) {
    respondJson(response, 404, { error: "Для выбранного среза нет данных." });
    return;
  }

  const systemPrompt = [
    "Ты помощник куратора колледжа SCM.",
    "Сформируй аналитический отчет по группе на русском языке.",
    "Используй только переданные данные и не выдумывай факты.",
    "Не ставь диагнозы и не делай медицинских или юридических выводов.",
    "Структурируй ответ короткими разделами с жирными заголовками и маркированными списками.",
    "Обязательно включи разделы: общая картина, положительная динамика, проблемные зоны, мероприятия и активность, рекомендации куратору, итог.",
    "Пиши официально, понятно и так, чтобы текст можно было использовать в колледжной отчетности почти без правок.",
  ].join(" ");
  const userPrompt = `Сформируй ИИ-отчет по данным SCM:\n${JSON.stringify(context, null, 2)}`;

  try {
    const { analysis, modelUsed } = await callAiProvider(aiProvider, systemPrompt, userPrompt);
    respondJson(response, 200, {
      ok: true,
      model: modelUsed,
      generatedAt: new Date().toISOString(),
      scope: context.scope,
      analysis: analysis || "ИИ не вернул текстовый ответ.",
    });
  } catch (error) {
    console.error("[AI group report]", error.message);
    respondJson(response, 502, { error: `Ошибка ИИ-провайдера (${aiProvider}): ${error.message}` });
  }
}

function buildAiStudentContext(currentState, student) {
  const assessment = evaluateStudentRisk(currentState, student);
  const studentEntries = currentState.entries
    .filter((entry) => entry.studentId === student.id)
    .map((entry) => {
      const eventItem = currentState.events.find((event) => event.id === entry.eventId);
      return {
        type: entry.type,
        category: entry.category,
        points: entry.points,
        date: entry.date,
        description: entry.description,
        measure: entry.measure,
        event: eventItem?.title || "",
      };
    })
    .sort((left, right) => String(right.date).localeCompare(String(left.date)));

  const groupStudents = currentState.students.filter((item) => item.group === student.group);
  const groupEntries = currentState.entries.filter((entry) => {
    const owner = currentState.students.find((item) => item.id === entry.studentId);
    return owner?.group === student.group;
  });

  return {
    student: {
      name: student.name,
      group: student.group,
      curator: student.curator,
      status: student.status,
      risk: assessment.level,
      riskScore: assessment.score,
      riskReasons: assessment.reasons,
      fileNumber: student.fileNumber,
      fileStatus: student.fileStatus,
      note: student.note,
      parentContactFilled: Boolean(student.parentContact),
      phoneFilled: Boolean(student.phone),
      personalFileAttached: Boolean(student.personalFileUrl),
    },
    balance: studentEntries.reduce((sum, entry) => sum + Number(entry.points || 0), 0),
    entries: studentEntries.slice(0, 20),
    groupSummary: {
      group: student.group,
      students: groupStudents.length,
      records: groupEntries.length,
      achievements: groupEntries.filter((entry) => entry.type === "achievement").length,
      violations: groupEntries.filter((entry) => entry.type === "violation").length,
      highRiskStudents: groupStudents.filter((item) => evaluateStudentRisk(currentState, item).level === "high").length,
    },
  };
}

function resolveAiGroupScope(currentState, requestedGroup = GROUP_SCOPE_ALL) {
  const normalizedRequested = normalizeComparableText(requestedGroup);
  if (!normalizedRequested || normalizedRequested === normalizeComparableText(GROUP_SCOPE_ALL)) {
    return {
      key: GROUP_SCOPE_ALL,
      label: "Все группы",
      isAll: true,
    };
  }

  const matchedGroup = [...new Set((currentState.students || []).map((student) => String(student.group || "").trim()).filter(Boolean))]
    .find((group) => normalizeComparableText(group) === normalizedRequested);

  if (!matchedGroup) {
    return null;
  }

  return {
    key: matchedGroup,
    label: matchedGroup,
    isAll: false,
  };
}

function validatePasswordPolicy(password) {
  const value = String(password || "");
  if (value.length < 8) {
    return "Пароль должен содержать не менее 8 символов.";
  }
  if (!/[A-ZА-ЯЁӘҒҚҢӨҰҮҺІ]/u.test(value)) {
    return "Пароль должен содержать хотя бы одну заглавную букву.";
  }
  if (!/[^\p{L}\p{N}\s]/u.test(value)) {
    return "Пароль должен содержать хотя бы один специальный знак.";
  }
  return "";
}

function buildAiGroupReportContext(currentState, requestedGroup = GROUP_SCOPE_ALL) {
  const scope = resolveAiGroupScope(currentState, requestedGroup);
  if (!scope) {
    return null;
  }

  const scopeStudents = (currentState.students || []).filter((student) =>
    scope.isAll || student.group === scope.key
  );
  if (!scopeStudents.length) {
    return null;
  }

  const studentIds = new Set(scopeStudents.map((student) => String(student.id || "")).filter(Boolean));
  const scopeEntries = (currentState.entries || []).filter((entry) =>
    studentIds.has(String(entry.studentId || ""))
  );
  const scopeEvents = (currentState.events || []).filter((eventItem) =>
    scope.isAll || eventItem.group === EVENT_GROUP_ALL || eventItem.group === scope.key
  );

  const studentsWithBalance = scopeStudents
    .map((student) => {
      const assessment = evaluateStudentRisk(currentState, student);
      return {
        id: student.id,
        name: student.name,
        group: student.group,
        status: student.status,
        risk: assessment.level,
        riskScore: assessment.score,
        riskReasons: assessment.reasons,
        balance: assessment.balance,
      };
    });

  const categorySummary = Object.entries(
    scopeEntries.reduce((acc, entry) => {
      const key = `${entry.type}:${entry.category}`;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {})
  ).map(([key, count]) => {
    const [type, category] = key.split(":");
    return { type, category, count };
  }).sort((left, right) => right.count - left.count).slice(0, 8);

  const monthlySummary = Object.entries(
    scopeEntries.reduce((acc, entry) => {
      const month = String(entry.date || "").slice(0, 7) || "unknown";
      acc[month] = acc[month] || { month, achievements: 0, violations: 0 };
      if (entry.type === "violation") {
        acc[month].violations += 1;
      } else {
        acc[month].achievements += 1;
      }
      return acc;
    }, {})
  ).map(([, value]) => value).sort((left, right) => String(left.month).localeCompare(String(right.month)));

  return {
    profile: {
      collegeName: currentState.profile?.collegeName || "",
      curatorName: currentState.profile?.curatorName || DEFAULT_CURATOR_NAME,
      semester: currentState.profile?.semester || "",
      reportNote: currentState.profile?.reportNote || "",
    },
    scope,
    generatedAt: currentDate(),
    metrics: {
      students: scopeStudents.length,
      records: scopeEntries.length,
      achievements: scopeEntries.filter((entry) => entry.type === "achievement").length,
      violations: scopeEntries.filter((entry) => entry.type === "violation").length,
      balance: scopeEntries.reduce((sum, entry) => sum + Number(entry.points || 0), 0),
      highRiskStudents: studentsWithBalance.filter((student) => student.risk === "high").length,
      supportStudents: scopeStudents.filter((student) => student.status !== "active").length,
      completedEvents: scopeEvents.filter((eventItem) => eventItem.status === "completed").length,
      plannedEvents: scopeEvents.filter((eventItem) => eventItem.status === "planned").length,
    },
    focusStudents: studentsWithBalance
      .filter((student) => student.status !== "active" || student.risk !== "low" || student.balance < 0)
      .sort((left, right) => {
        if (left.riskScore !== right.riskScore) {
          return right.riskScore - left.riskScore;
        }
        return left.balance - right.balance;
      })
      .slice(0, 6),
    topPositiveStudents: studentsWithBalance
      .slice()
      .sort((left, right) => right.balance - left.balance)
      .slice(0, 5),
    topNegativeStudents: studentsWithBalance
      .slice()
      .sort((left, right) => left.balance - right.balance)
      .slice(0, 5),
    categorySummary,
    monthlySummary,
    events: scopeEvents
      .slice()
      .sort((left, right) => String(right.date).localeCompare(String(left.date)))
      .slice(0, 8)
      .map((eventItem) => ({
        title: eventItem.title,
        date: eventItem.date,
        status: eventItem.status,
        category: eventItem.category,
        participants: Number(eventItem.participants || 0),
        group: eventItem.group,
      })),
  };
}

// ── Универсальный вызов ИИ-провайдера ───────────────────────────────────────
function getAdminContext(request, response) {
  const currentState = readState();
  const actor = getActorFromRequest(request, currentState);
  if (!actor || actor.role !== "admin") {
    respondJson(response, 403, { error: "Только администратор." });
    return null;
  }
  return { currentState, actor };
}

async function handleAdminGetUsers(request, response) {
  await handleAdminGetAccounts(request, response);
}

async function handleAdminGetStats(request, response) {
  const ctx = getAdminContext(request, response);
  if (!ctx) {
    return;
  }

  const { currentState } = ctx;
  const accounts = getAdminAccounts(currentState);
  const groups = getKnownGroups(currentState).sort((left, right) => left.localeCompare(right, "ru"));

  respondJson(response, 200, {
    ok: true,
    stats: {
      totalStudents: currentState.students.length,
      totalEntries: currentState.entries.length,
      totalEvents: currentState.events.length,
      registeredUsers: dbGetAllUsersRaw().length,
      totalAccounts: accounts.length,
      highRiskStudents: currentState.students.filter((student) => evaluateStudentRisk(currentState, student).level === "high").length,
      groups,
      groupsCount: groups.length,
      activeAccounts: accounts.filter((account) => account.isActive).length,
      inactiveAccounts: accounts.filter((account) => !account.isActive).length,
      demoAccounts: accounts.filter((account) => account.isDemo).length,
    },
  });
}

async function handleAdminGetAccounts(request, response) {
  const ctx = getAdminContext(request, response);
  if (!ctx) {
    return;
  }

  respondJson(response, 200, {
    ok: true,
    accounts: getAdminAccounts(ctx.currentState),
  });
}

async function handleAdminCreateAccount(request, response) {
  const ctx = getAdminContext(request, response);
  if (!ctx) {
    return;
  }

  let body;
  try {
    body = await readJsonBody(request);
  } catch {
    respondJson(response, 400, { error: "Некорректный JSON." });
    return;
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const role = normalizeAccountRole(body.role);
  const isActive = body.isActive !== false;
  const requestedGroup = normalizeGroupName(body.group);
  const createGroup = body.createGroup === true;

  if (name.length < 2) {
    respondJson(response, 400, { error: "Имя: минимум 2 символа." });
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    respondJson(response, 400, { error: "Некорректный email." });
    return;
  }
  const passwordError = validatePasswordPolicy(password);
  if (passwordError) {
    respondJson(response, 400, { error: passwordError });
    return;
  }
  if (hasConflictingDemoEmail(email) || dbFindUserByEmail(email)) {
    respondJson(response, 409, { error: "Пользователь с таким email уже существует." });
    return;
  }
  if (role === "curator") {
    if (requestedGroup.length < 2 || requestedGroup.length > 40 || [GROUP_SCOPE_ALL, EVENT_GROUP_ALL].includes(requestedGroup)) {
      respondJson(response, 400, { error: "Для куратора укажите корректное название группы длиной от 2 до 40 символов." });
      return;
    }
    const existingGroup = getKnownGroups(ctx.currentState)
      .find((group) => group.toLocaleLowerCase("ru") === requestedGroup.toLocaleLowerCase("ru"));
    if (createGroup && existingGroup) {
      respondJson(response, 409, { error: "Такая группа уже существует. Выберите её из списка существующих групп." });
      return;
    }
    if (!createGroup && !existingGroup) {
      respondJson(response, 400, { error: "Выбранная группа не найдена. Используйте режим создания новой группы." });
      return;
    }
  }

  let studentLink;
  try {
    studentLink = resolveStudentLinkPayload(ctx.currentState, role, body.linkedStudentId, requestedGroup);
  } catch (error) {
    respondJson(response, 400, { error: error.message });
    return;
  }

  const newUser = {
    id: `user-${Date.now()}-${crypto.randomBytes(4).toString("hex")}`,
    name,
    email,
    role,
    group_name: studentLink.groupName,
    linked_student_id: studentLink.linkedStudentId,
    password_hash: hashPassword(password),
    created_at: new Date().toISOString(),
    is_active: isActive,
  };

  dbCreateUser(newUser);
  upsertStateAccount(ctx.currentState, accountFromUserRow(newUser));
  if (role === "curator") {
    ensureGroupWorkspace(ctx.currentState, studentLink.groupName, { curatorName: name });
  }

  const nextState = writeState(ctx.currentState);
  respondJson(response, 201, {
    ok: true,
    account: accountFromUserRow(newUser),
    state: nextState,
  });
}

async function handleAdminUpdateAccount(request, response, accountId) {
  const ctx = getAdminContext(request, response);
  if (!ctx) {
    return;
  }

  const normalizedAccountId = String(accountId || "").trim();
  if (!normalizedAccountId) {
    respondJson(response, 400, { error: "Не указан идентификатор аккаунта." });
    return;
  }
  if (isDefaultAccountId(normalizedAccountId)) {
    respondJson(response, 409, { error: "Демо-профиль нельзя изменять через админ-модуль." });
    return;
  }

  const userId = getUserIdFromAccountId(normalizedAccountId, ctx.currentState);
  const existingUser = dbFindUserById(userId);
  if (!existingUser) {
    removeStateAccount(ctx.currentState, normalizedAccountId);
    const nextState = writeState(ctx.currentState);
    respondJson(response, 200, {
      ok: true,
      removedOrphan: true,
      state: nextState,
      deleted: {
        users: 0,
      },
    });
    return;
  }

  let body;
  try {
    body = await readJsonBody(request);
  } catch {
    respondJson(response, 400, { error: "Некорректный JSON." });
    return;
  }

  const name = String(body.name ?? existingUser.name ?? "").trim();
  const email = String(body.email ?? existingUser.email ?? "").trim().toLowerCase();
  const role = normalizeAccountRole(body.role || existingUser.role);
  const password = String(body.password || "");
  const isActive = typeof body.isActive === "boolean" ? body.isActive : Boolean(existingUser.is_active);
  const requestedGroup = normalizeGroupName(body.group ?? existingUser.group_name);
  const createGroup = body.createGroup === true;

  if (name.length < 2) {
    respondJson(response, 400, { error: "Имя: минимум 2 символа." });
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    respondJson(response, 400, { error: "Некорректный email." });
    return;
  }
  const passwordError = password ? validatePasswordPolicy(password) : "";
  if (passwordError) {
    respondJson(response, 400, { error: passwordError });
    return;
  }
  if (hasConflictingDemoEmail(email, normalizedAccountId)) {
    respondJson(response, 409, { error: "Email уже используется демо-профилем." });
    return;
  }

  const userWithSameEmail = dbFindUserByEmail(email);
  if (userWithSameEmail && userWithSameEmail.id !== existingUser.id) {
    respondJson(response, 409, { error: "Пользователь с таким email уже существует." });
    return;
  }
  if (role === "curator") {
    if (requestedGroup.length < 2 || requestedGroup.length > 40 || [GROUP_SCOPE_ALL, EVENT_GROUP_ALL].includes(requestedGroup)) {
      respondJson(response, 400, { error: "Для куратора укажите корректное название группы длиной от 2 до 40 символов." });
      return;
    }
    const existingGroup = getKnownGroups(ctx.currentState)
      .find((group) => group.toLocaleLowerCase("ru") === requestedGroup.toLocaleLowerCase("ru"));
    const sameAssignedGroup = normalizeGroupName(existingUser.group_name).toLocaleLowerCase("ru") === requestedGroup.toLocaleLowerCase("ru");
    if (createGroup && existingGroup && !sameAssignedGroup) {
      respondJson(response, 409, { error: "Такая группа уже существует. Выберите её из списка существующих групп." });
      return;
    }
    if (!createGroup && !existingGroup) {
      respondJson(response, 400, { error: "Выбранная группа не найдена. Используйте режим создания новой группы." });
      return;
    }
  }

  let studentLink;
  try {
    studentLink = resolveStudentLinkPayload(
      ctx.currentState,
      role,
      body.linkedStudentId ?? existingUser.linked_student_id,
      requestedGroup
    );
  } catch (error) {
    respondJson(response, 400, { error: error.message });
    return;
  }

  const updatedUser = {
    ...existingUser,
    name,
    email,
    role,
    group_name: studentLink.groupName,
    linked_student_id: studentLink.linkedStudentId,
    password_hash: password ? hashPassword(password) : existingUser.password_hash,
    is_active: isActive,
  };

  dbUpdateUser(updatedUser);
  if (!isActive) {
    destroySessionsForUserIds([updatedUser.id]);
  }

  if (role === "student" && studentLink.student) {
    ctx.currentState.students = ctx.currentState.students.map((student) =>
      student.id === studentLink.student.id
        ? { ...student, email: email || student.email }
        : student
    );
  }

  upsertStateAccount(ctx.currentState, accountFromUserRow(updatedUser));
  if (role === "curator") {
    ensureGroupWorkspace(ctx.currentState, studentLink.groupName, { curatorName: name });
  }
  const nextState = writeState(ctx.currentState);

  respondJson(response, 200, {
    ok: true,
    account: accountFromUserRow(updatedUser),
    state: nextState,
  });
}

async function handleAdminDeleteAccount(request, response, accountId) {
  const ctx = getAdminContext(request, response);
  if (!ctx) {
    return;
  }

  const normalizedAccountId = String(accountId || "").trim();
  if (!normalizedAccountId) {
    respondJson(response, 400, { error: "Не указан идентификатор аккаунта." });
    return;
  }
  if (isDefaultAccountId(normalizedAccountId)) {
    respondJson(response, 409, { error: "Нельзя удалить встроенный демо-профиль." });
    return;
  }

  const userId = getUserIdFromAccountId(normalizedAccountId, ctx.currentState);
  const existingUser = dbFindUserById(userId);
  if (!existingUser) {
    respondJson(response, 404, { error: "Аккаунт не найден." });
    return;
  }

  removeStateAccount(ctx.currentState, normalizedAccountId);
  const nextState = writeState(ctx.currentState);
  const deletedUsersCount = dbDeleteUsersByIds([existingUser.id]);
  destroySessionsForUserIds([existingUser.id]);

  respondJson(response, 200, {
    ok: true,
    state: nextState,
    deleted: {
      accountId: normalizedAccountId,
      userId: existingUser.id,
      users: deletedUsersCount,
    },
  });
}
function getAdminAccounts(currentState = readState()) {
  return mergeAccountsById(
    defaultDemoAccounts(),
    currentState.accounts || [],
    dbGetAllUsersRaw().map(accountFromUserRow)
  );
}

function getUserIdFromAccountId(accountId, currentState = readState()) {
  const normalizedAccountId = String(accountId || "").trim();
  if (!normalizedAccountId) {
    return "";
  }

  const account = (currentState.accounts || []).find((item) => item.id === normalizedAccountId);
  if (account?.userId) {
    return String(account.userId);
  }

  return normalizedAccountId.startsWith("acc-")
    ? normalizedAccountId.slice(4)
    : "";
}

function resolveStudentLinkPayload(currentState, role, linkedStudentId = "", groupName = "") {
  const normalizedRole = normalizeAccountRole(role);
  const normalizedGroupName = String(groupName || "").trim();
  if (normalizedRole !== "student") {
    return {
      linkedStudentId: "",
      groupName: normalizedGroupName,
      student: null,
    };
  }

  const normalizedLinkedStudentId = String(linkedStudentId || "").trim();
  if (!normalizedLinkedStudentId) {
    if (!normalizedGroupName) {
      throw new Error("Для роли студента нужно выбрать группу или привязать существующего студента.");
    }
    return {
      linkedStudentId: "",
      groupName: normalizedGroupName,
      student: null,
    };
  }

  const student = currentState.students.find((item) => String(item.id || "") === normalizedLinkedStudentId);
  if (!student) {
    throw new Error("Для роли студента нужно выбрать существующего студента.");
  }

  return {
    linkedStudentId: String(student.id),
    groupName: String(student.group || normalizedGroupName || DEFAULT_GROUP),
    student,
  };
}

function upsertStateAccount(currentState, account) {
  currentState.accounts = mergeAccountsById(currentState.accounts || [], [account]);
  return currentState;
}

function removeStateAccount(currentState, accountId) {
  currentState.accounts = (currentState.accounts || []).filter((account) => account.id !== accountId);
  return currentState;
}

function getUserFromSession(request) {
  const sid = getSid(request);
  const session = getSession(sid);
  if (!session || !session.userId) {
    return null;
  }

  const user = dbFindUserById(session.userId);
  if (!user || !Boolean(user.is_active)) {
    destroySession(sid);
    return null;
  }

  return user;
}

function getActorFromSession(request, currentState) {
  const sid = getSid(request);
  const session = getSession(sid);
  if (!session) {
    return null;
  }

  if (session.userId) {
    const user = getUserFromSession(request);
    if (!user) {
      return null;
    }

    const accountId = accountIdFromUserId(user.id);
    return currentState.accounts.find((account) => account.id === accountId) || accountFromUserRow(user);
  }

  const demoAccountId = String(session.demoAccountId || "").trim();
  const account = currentState.accounts.find((item) => item.id === demoAccountId) || null;
  if (!account || !isDefaultAccountId(account.id) || account.isActive === false) {
    destroySession(sid);
    return null;
  }

  return account;
}

function getActorForStateRequest(request, currentState) {
  return getActorFromRequest(request, currentState);
}

async function handleRegister(request, response) {
  respondJson(response, 403, {
    error: "Публичная регистрация отключена. Новый доступ создаёт администратор.",
  });
}

async function handleLoginPassword(request, response) {
  let body;
  try { body = await readJsonBody(request); }
  catch { respondJson(response, 400, { error: "Некорректный JSON" }); return; }

  const email    = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (!email || !password)
    { respondJson(response, 400, { error: "Укажите email и пароль." }); return; }

  const user = dbFindUserByEmail(email);
  if (!user || !verifyPassword(password, user.password_hash))
    { respondJson(response, 401, { error: "Неверный email или пароль." }); return; }
  if (!Boolean(user.is_active)) {
    respondJson(response, 403, { error: "Аккаунт деактивирован администратором." });
    return;
  }

  const currentState = readState();
  const resolvedLinkedStudentId = resolveLinkedStudentId(currentState, {
    ...user,
    linkedStudentId: user.linked_student_id,
  });
  let accountId = null;
  let stateChanged = false;

  if (user.role === "student") {
    if (resolvedLinkedStudentId && user.linked_student_id !== resolvedLinkedStudentId) {
      dbUpdateUserLinkedStudentId(user.id, resolvedLinkedStudentId);
      user.linked_student_id = resolvedLinkedStudentId;
    }

    const ensuredStudent = ensureStudentRecord(currentState.students, {
      id: resolvedLinkedStudentId,
      name: user.name,
      email: user.email,
      group: user.group_name,
    });
    if (ensuredStudent.changed) {
      currentState.students = ensuredStudent.students;
      stateChanged = true;
    }
  }

  const nextAccount = accountFromUserRow({
    ...user,
    linked_student_id: resolvedLinkedStudentId || user.linked_student_id,
  });
  accountId = nextAccount.id;
  const previousAccount = currentState.accounts.find((account) => account.id === accountId) || null;
  upsertStateAccount(currentState, nextAccount);
  if (!previousAccount || JSON.stringify(normalizeAccount(previousAccount)) !== JSON.stringify(nextAccount)) {
    stateChanged = true;
  }

  if (stateChanged) {
    writeState(currentState);
  }

  const sid = createUserSession(user.id);
  setSessionCookie(response, sid);
  console.log(`[auth] Вход: ${email} → accountId: ${accountId}`);
  respondJson(response, 200, { ok: true, user: safeUser(user), accountId });
}
function handleLogout(request, response) {
  const sid = getSid(request);
  if (sid) destroySession(sid);
  clearSessionCookie(response);
  respondJson(response, 200, { ok: true });
}

function handleMe(request, response) {
  const sid = getSid(request);
  const session = getSession(sid);
  if (!session) { respondJson(response, 401, { error: "Не авторизован." }); return; }
  const user = dbFindUserById(session.userId);
  if (!user) {
    destroySession(sid);
    clearSessionCookie(response);
    respondJson(response, 401, { error: "Пользователь не найден." });
    return;
  }
  if (!Boolean(user.is_active)) {
    destroySession(sid);
    clearSessionCookie(response);
    respondJson(response, 403, { error: "Аккаунт деактивирован администратором." });
    return;
  }
  respondJson(response, 200, { ok: true, user: safeUser(user) });
}

function handleGetUsers(request, response) {
  const currentState = readState();
  const actor = getActorFromRequest(request, currentState);
  if (!actor || actor.role !== "admin") {
    respondJson(response, 403, { error: "Только администратор." });
    return;
  }
  const users = dbGetAllUsers();
  respondJson(response, 200, { ok: true, users });
}

async function handleDeleteAccount(request, response, accountId) {
  const currentState = readState();
  const actor = getActorFromRequest(request, currentState);
  if (!actor || actor.role !== "curator") {
    respondJson(response, 403, { error: "Удалять профили может только куратор." });
    return;
  }

  const normalizedAccountId = String(accountId || "").trim();
  if (!normalizedAccountId) {
    respondJson(response, 400, { error: "Не указан идентификатор профиля." });
    return;
  }

  if (isDefaultAccountId(normalizedAccountId)) {
    respondJson(response, 409, { error: "Нельзя удалить встроенный демо-профиль." });
    return;
  }

  const account = currentState.accounts.find((item) => item.id === normalizedAccountId);
  if (!account) {
    respondJson(response, 404, { error: "Профиль не найден." });
    return;
  }

  const derivedUserId = normalizedAccountId.startsWith("acc-")
    ? normalizedAccountId.slice(4)
    : "";
  const directUser = derivedUserId ? dbFindUserById(derivedUserId) : null;
  const usersByEmail = dbFindUsersByEmails(account.email ? [account.email] : []);
  const userIdsToDelete = [...new Set(
    [directUser, ...usersByEmail]
      .filter(Boolean)
      .map((user) => String(user.id || "").trim())
      .filter(Boolean)
  )];

  currentState.accounts = currentState.accounts.filter((item) => item.id !== normalizedAccountId);

  const nextState = writeState(currentState);
  const deletedUsersCount = dbDeleteUsersByIds(userIdsToDelete);
  destroySessionsForUserIds(userIdsToDelete);

  respondJson(response, 200, {
    ok: true,
    state: nextState,
    deleted: {
      accountId: normalizedAccountId,
      role: account.role,
      users: deletedUsersCount,
    },
  });
}

async function handleDeleteStudent(request, response, studentId) {
  const currentState = readState();
  const actor = getActorFromRequest(request, currentState);
  if (!actor || actor.role !== "curator") {
    respondJson(response, 403, { error: "Удалять студентов может только куратор." });
    return;
  }

  const normalizedStudentId = String(studentId || "").trim();
  if (!normalizedStudentId) {
    respondJson(response, 400, { error: "Не указан идентификатор студента." });
    return;
  }

  const student = currentState.students.find((item) => item.id === normalizedStudentId);
  if (!student) {
    respondJson(response, 404, { error: "Студент не найден." });
    return;
  }
  if (normalizeGroupName(student.group) !== normalizeGroupName(actor.group)) {
    respondJson(response, 403, { error: "Куратор может удалять студентов только из своей группы." });
    return;
  }

  const linkedAccounts = getLinkedAccountsForStudent(currentState, student);
  const defaultLinkedAccounts = linkedAccounts.filter((account) => isDefaultAccountId(account.id));
  if (defaultLinkedAccounts.length) {
    respondJson(response, 409, {
      error: "Нельзя удалить демо-студента, к которому привязан встроенный профиль входа.",
    });
    return;
  }

  const customLinkedAccounts = linkedAccounts.filter((account) => !isDefaultAccountId(account.id));
  const usersByStudentId = dbFindUsersByLinkedStudentId(normalizedStudentId);
  const usersByEmail = dbFindUsersByEmails(customLinkedAccounts.map((account) => account.email));
  const userIdsToDelete = [...new Set(
    [...usersByStudentId, ...usersByEmail]
      .map((user) => String(user.id || "").trim())
      .filter(Boolean)
  )];
  const accountIdsToDelete = new Set(customLinkedAccounts.map((account) => account.id));
  const deletedEntriesCount = currentState.entries.filter((entry) => entry.studentId === normalizedStudentId).length;

  currentState.students = currentState.students.filter((item) => item.id !== normalizedStudentId);
  currentState.entries = currentState.entries.filter((entry) => entry.studentId !== normalizedStudentId);
  currentState.accounts = currentState.accounts.filter((account) => !accountIdsToDelete.has(account.id));

  const nextState = writeState(currentState);
  const deletedUsersCount = dbDeleteUsersByIds(userIdsToDelete);
  destroySessionsForUserIds(userIdsToDelete);

  respondJson(response, 200, {
    ok: true,
    state: buildStateForActor(nextState, actor),
    deleted: {
      studentId: normalizedStudentId,
      accounts: accountIdsToDelete.size,
      users: deletedUsersCount,
      entries: deletedEntriesCount,
    },
  });
}
