# Технический отчёт по коду проекта SCM

## 1. Общая архитектура

Проект построен как монолитное локальное веб-приложение без фронтенд-фреймворков.

- `index.html` — вся HTML-структура интерфейса: экран входа, оболочка приложения, разделы, модальные окна, toast и встроенный скрипт формы входа по паролю.
- `styles.css` — единый файл стилей: темы, сетки, таблицы, карточки, формы, модальные окна, адаптивность, печать, стили годового плана и ИИ-блоков.
- `app.js` — вся клиентская логика на `vanilla JavaScript`: загрузка данных, синхронизация с сервером, рендеринг, фильтрация, пагинация, CRUD-операции, переключение ролей/представлений, экспорт, импорт, вызовы ИИ.
- `server.js` — основной backend на `Node.js`, который:
  - раздаёт статические файлы,
  - обслуживает API,
  - хранит состояние в `SQLite`,
  - управляет сессиями,
  - ограничивает доступ по ролям,
  - вызывает ИИ-провайдеров.
- `auth.js` — архивный модуль авторизации на JSON-хранилище; в текущем runtime не используется.
- `data/scm.sqlite` — основная база данных.
- `docs/personal-files` — Word-файлы личных дел студентов.
- `scripts/smoke-test.js` и `smoke-test.bat` — автоматическая smoke-проверка.

### Использованные технологии

- Frontend: `HTML5`, `CSS3`, `Vanilla JavaScript`
- Backend: `Node.js`
- База данных: `SQLite` через встроенный модуль `node:sqlite` (`DatabaseSync`)
- Хранилище браузера: `localStorage`, `sessionStorage`
- Сессии: in-memory `Map` на сервере + cookie `SCM_SID`
- ИИ-интеграции: `Gemini`, `Groq`, `OpenAI` через HTTP API
- Шрифты: `Unbounded`, `Golos Text` из `Google Fonts`
- Иконки: emoji в интерфейсе, отдельная икон-библиотека не используется
- Фреймворки/библиотеки UI: не используются
- NPM-зависимости: не используются, кроме возможностей самого Node.js

## 2. Структура компонентов интерфейса

| Компонент | Разметка | Назначение | Данные | Основные стили |
|---|---|---|---|---|
| Экран авторизации | `#authScreen`, `.auth-screen`, `.auth-card` | Показывается до входа; содержит вкладки доступа, парольного входа и demo-входа | `state.accounts`, session/cookie | `.auth-screen`, `.auth-card`, `.auth-tabs`, `.auth-tab-panel`, `.account-picker` |
| Блок брендирования | `.auth-brand`, `.logo-badge`, `.logo-sub` | Визуальный заголовок SCM | `state.profile.collegeName`, тексты локализации | `.logo-badge`, `.logo-sub` |
| Парольный вход | `#tabPanelPassword`, `#pwEmail`, `#pwPassword`, `#pwLoginBtn`, `#pwError` | Отправляет логин/пароль на `/api/auth/login-password` | email, password, `accountId` из ответа | `.form-group`, `.form-input`, `.auth-error`, `.auth-submit-btn` |
| Быстрый вход | `#tabPanelDemo`, `#authAccountList` | Вход по встроенным demo-профилям | `DEFAULT_ACCOUNTS`, `state.accounts` | `.account-picker`, `.account-card` |
| Сайдбар | `#sidebar`, `.sidebar`, `.sidebar-nav` | Главная навигация по разделам | `ui.activeView`, роль пользователя | `.sidebar`, `.nav-item`, `.nav-label`, `.sidebar-footer` |
| Карточка профиля внизу сайдбара | `#profileAvatar`, `#profileName`, `#profileRole`, `#logoutButton` | Показывает текущий аккаунт и даёт выход | `currentAccount()` | `.curator-card`, `.avatar`, `.logout-button` |
| Верхняя панель | `.topbar`, `#topbarTitle`, `#topbarSubtitle` | Заголовок раздела, действия, язык, тема, группы | `ui.activeView`, `state.preferences`, `ui.activeGroup` | `.topbar`, `.topbar-actions`, `.control-select`, `.theme-toggle` |
| Переключатель групп | `#groupBadges`, `.group-badge` | Сужает срез данных по группе | `ui.activeGroup`, `state.students`, роль | `.group-badges`, `.group-badge` |
| Раздел «Журнал» | `#view-journal`, `#journalTableBody`, `#journalStats` | Таблица достижений/нарушений | `state.entries`, `state.students`, `state.events` | `.panel`, `.filter-bar`, `.table-wrap`, `.pagination` |
| Раздел «Студенты» | `#view-students`, `#studentTableBody`, `#studentStats` | Карточки/таблица личных дел студентов | `state.students`, баланс из `entries` | `.panel`, `.table-wrap`, `.compact-stats` |
| Раздел «Мероприятия» | `#view-events`, `#eventGrid`, `#eventStats` | Карточки мероприятий | `state.events` | `.card-grid`, `.card`, `.pagination` |
| Раздел «Аналитика» | `#view-stats`, `#groupChart`, `#categoryChart`, `#curatorChart`, `#monthChart` | Сводные метрики и кастомные bar charts | агрегаты из `students`, `entries`, `events` | `.chart-grid`, `.bar-chart`, `.ranking-list`, `.summary-list` |
| Раздел «Отчёты» | `#view-reports`, `#reportMetrics`, `#reportTextPreview` | Генерация печатной сводки, TXT-отчёта и ИИ-отчёта | `getScopeStudents/Entries/Events`, `aiGroupReportState` | `.report-grid`, `.report-card`, `.report-text`, `.inline-actions` |
| ИИ-отчёт по группе | `#generateAiReportInline`, `#reportAiMeta`, `#reportAiBody` | Запускает `/api/ai/group-report` и рендерит markdown | `aiGroupReportState`, текущий срез | `.report-ai-header`, `.report-ai-body`, `.ai-heading` |
| Раздел «Администрирование» | `#view-admin`, `#adminStats`, `#adminAccountTableBody` | Сводка системы и управление доступами | `adminPanelState.stats`, `adminPanelState.accounts` | `.analytics-grid`, `.table-wrap`, `.filter-bar` |
| Раздел «Настройки» | `#view-settings`, `#profileForm`, `#settingsSummary`, `#settingsAccountList` | Профиль системы, экспорт/импорт, restore demo | `state.profile`, `state.preferences`, `state.accounts` | `.settings-grid`, `.settings-actions`, `.settings-account-list` |
| Раздел «План на учебный год» | `#view-yearplan`, `#yearPlanContainer` | Табличное ведение плана по месяцам | `state.yearPlan` | `.yp-wrap`, `.yp-grid`, `.yp-row`, `.yp-ta` |
| Модальное окно записи журнала | `#entryModalOverlay`, `#entryForm` | Создание/редактирование записи | `ui.editing.entryId`, `state.entries` | `.modal-overlay`, `.modal`, `.type-toggle` |
| Модальное окно студента | `#studentModalOverlay`, `#studentForm` | Создание/редактирование студента | `ui.editing.studentId`, `state.students` | `.modal`, `.form-row`, `.form-textarea` |
| Модальное окно события | `#eventModalOverlay`, `#eventForm` | Создание/редактирование мероприятия | `ui.editing.eventId`, `state.events` | `.modal`, `.form-row` |
| Модальное окно ИИ-анализа студента | `#aiModalOverlay`, `#aiAnalysisBody` | Показывает ИИ-анализ одного студента | ответ `/api/ai/student-summary` | `.modal-wide`, `.ai-analysis-body` |
| Модальное окно admin-аккаунта | `#adminAccountModalOverlay`, `#adminAccountForm` | Создание/редактирование зарегистрированного пользователя | `ui.editing.accountId`, `adminPanelState.accounts` | `.modal`, `.form-check` |
| Toast-уведомления | `#toast` | Сообщения об успехе и ошибках | текст из `showToast()` | `.toast`, `.toast.show` |

## 3. Описание JavaScript-логики

### 3.1. Глобальные переменные и константы в `app.js`

| Имя | Назначение |
|---|---|
| `STORAGE_KEY` | Ключ `localStorage` для локального кэша состояния |
| `JOURNAL_PAGE_SIZE`, `STUDENT_PAGE_SIZE`, `EVENT_PAGE_SIZE` | Размер страниц в таблицах/карточках |
| `GROUP_ALL`, `EVENT_GROUP_ALL` | Служебные значения для «все группы» |
| `DEFAULT_GROUP`, `DEFAULT_CURATOR_NAME` | Значения по умолчанию |
| `LANGUAGES`, `THEMES` | Допустимые настройки языка и темы |
| `API_BASE` | Базовый URL API; при открытии `file://` указывает на `http://127.0.0.1:8080` |
| `SESSION_ACCOUNT_STORAGE_KEY` | Ключ браузерного хранения ID текущего аккаунта |
| `STUDENT_SYNC_INTERVAL_MS` | Интервал автосинхронизации студента |
| `PERSONAL_FILE_BASE_URL`, `PERSONAL_FILE_BY_STUDENT_ID` | Маппинг Word-файлов личных дел |
| `LINKED_STUDENT_DEFAULTS` | Предзаполненные данные двух demo-студентов |
| `*_DEFS`, `*_MAP`, `TEXT`, `ROLE_LABELS` | Справочники статусов, категорий, переводов и ролей |
| `DEFAULT_ACCOUNTS` | 4 встроенных demo-аккаунта |
| `ui` | UI-состояние: текущий view, группа, страницы, фильтры, редактируемые записи |
| `state` | Основное клиентское состояние приложения |
| `elements` | Кэш DOM-элементов |
| `toastTimer` | Таймер скрытия toast |
| `studentSyncTimer` | Таймер автосинхронизации для роли student |
| `stateSyncInFlight` | Флаг защиты от параллельной синхронизации |
| `adminPanelState` | Состояние админ-панели: loading, stats, accounts |
| `aiGroupReportState` | Состояние ИИ-отчёта по группе |

### 3.2. Функции `index.html` (inline script)

- `clearMsgs()` — очищает ошибки входа по паролю; параметров нет; возвращает `void`.
- `showErr(id, msg)` — показывает сообщение об ошибке в элементе; принимает `id`, `msg`; возвращает `void`.
- `loginByPassword()` — выполняет POST на `/api/auth/login-password`, затем пытается авторизовать SPA через `loginWithAccount`; возвращает `Promise<void>`.
- `tryLogin(retries)` — вложенная функция ретрая после парольного входа; ждёт готовности `app.js`.
- `tryAutoLogin(retries)` — вложенная функция для автологина после перезагрузки, если `accountId` был временно сохранён в `sessionStorage`.

### 3.3. Клиентские функции `app.js`

#### Инициализация и состояние

- `createAiGroupReportState()` — создаёт пустой объект состояния ИИ-отчёта; возвращает объект.
- `resetAiGroupReportState()` — сбрасывает `aiGroupReportState`; `void`.
- `init()` — точка входа после `DOMContentLoaded`; кэширует DOM, вешает события, загружает состояние, применяет тему, вызывает `renderAll`; `Promise<void>`.
- `cacheElements()` — сохраняет ссылки на все `id`/DOM-узлы в объект `elements`; `void`.
- `bindEvents()` — регистрирует все пользовательские события; `void`.

#### Фабрики и нормализация данных

- `buildDemoState()` — собирает полный demo-state на клиенте; возвращает объект состояния.
- `makeStudent(id, name, group, overrides)` — фабрика студента; возвращает объект `student`.
- `makeEvent(id, title, group, overrides)` — фабрика события; возвращает объект `event`.
- `makeEntry(id, studentId, type, category, points, date, overrides)` — фабрика записи журнала; возвращает объект `entry`.
- `mapDefs(defs)` — превращает массив справочника в map по `key`; возвращает объект.
- `normalizeAccount(input)` — приводит аккаунт к единой форме; возвращает объект `account`.
- `normalizeState(input)` — приводит всё состояние к рабочему виду; возвращает объект `state`.
- `buildDemoStateBase()` — каркас стартового состояния; возвращает объект.
- `buildPublicState()` — публичное урезанное состояние для экрана входа; возвращает объект.
- `normalizeStudent(student)` — нормализует карточку студента; возвращает объект `student`.
- `defaultYearPlan()` — создаёт план из 10 месяцев; возвращает массив.
- `normalizeEvent(eventItem)` — нормализует событие; возвращает объект `event`.
- `normalizeEntry(entry)` — нормализует запись журнала; возвращает объект `entry`.
- `matchDefKey(value, defs, fallback)` — сопоставляет значение со справочником; возвращает `key`.
- `normalizeGroupValue(value)` — нормализует группу и служебные значения; возвращает строку.

#### Утилиты

- `t(key, vars)` — локализатор интерфейса; возвращает строку.
- `getLanguage()` — отдаёт текущий язык; возвращает `ru/kz/en`.
- `enumLabel(definition, key)` — выдаёт локализованную подпись справочного значения.
- `uid(prefix)` — генерирует ID на клиенте.
- `today()` — отдаёт сегодняшнюю дату в формате `YYYY-MM-DD`.
- `normalizeDateValue(value)` — приводит дату к `YYYY-MM-DD`.
- `parseDateInput(value)` — превращает строку даты в `Date`.
- `formatDate(value)` — форматирует дату для UI.
- `csvCell(value)` — экранирует ячейку CSV.
- `escapeHtml(value)` — HTML-экранирование.
- `formatPoints(value)` — форматирует баллы с `+/-`.
- `migrateCuratorName(value)` — заменяет legacy-ФИО куратора.
- `getLinkedStudentDefaults(studentId)` — берёт предзаполненные значения для demo-студента.
- `getPersonalFileDefaults(studentId)` — строит имя/URL личного дела.
- `riskClass(risk)` — возвращает CSS-класс риска.
- `getInitials(value)` — инициалы для аватара.

#### Загрузка, хранение и синхронизация

- `loadState()` — сначала пытается взять `/api/bootstrap`, затем нормализует состояние; возвращает `Promise<state>`.
- `persist()` — сохраняет `state` в `localStorage` и отправляет на сервер при роли `curator/admin`; `void`.
- `getStoredSessionAccountId()` — читает ID аккаунта из `localStorage`.
- `saveSessionAccountId(accountId)` — сохраняет/удаляет ID аккаунта.
- `getStateRequestHeaders(accountId)` — формирует заголовки для `/api/state`.
- `isDefaultAccountId(accountId)` — проверяет, demo ли это аккаунт.
- `resolveSessionAccountId(nextState, preferredAccountId)` — восстанавливает сессию после синка.
- `apiRequest(pathname, options)` — универсальная клиентская обёртка над `fetch`; возвращает `Promise<payload>`.
- `saveStateToServer(nextState)` — отправляет `PUT /api/state`; `Promise<void>`.
- `updateStudentAutoSync()` — запускает/останавливает таймер автосинхронизации студента.
- `refreshStateFromServer(options)` — перетягивает состояние с сервера; возвращает `Promise<boolean>`.
- `applyPreferences()` — применяет тему и язык к DOM.
- `renderAll()` — единая точка полного рендера всех разделов.

#### Авторизация и роли

- `renderAuth()` — рендерит текстовую часть экрана входа.
- `renderAuthAccounts()` — рисует карточки demo-аккаунтов.
- `loginWithAccount(accountId, options)` — вход в SPA под выбранным аккаунтом; возвращает `Promise<boolean>`.
- `logout()` — выход, очистка локальных сессионных данных.
- `currentAccount()` — возвращает текущий аккаунт или `null`.
- `isCurator()`, `isAdmin()`, `isCuratorOrAdmin()` — role guards.
- `getLinkedStudent(account)` — находит связанного студента для student-аккаунта.
- `resetAdminPanelState()` — сбрасывает состояние админки.
- `accountSourceLabel(source)` — подпись источника аккаунта.
- `accountStatusLabel(isActive)` — подпись активности аккаунта.
- `refreshAdminPanel(options)` — загружает `/api/admin/stats` и `/api/admin/accounts`.
- `applySessionScope()` — ограничивает доступные разделы и активную группу в зависимости от роли.

#### Оболочка и навигация

- `renderShell()` — рендерит сайдбар, топбар, actions, профиль.
- `getViewConfig(view)` — возвращает title/subtitle для раздела.
- `renderGroupBadges()` — рисует список доступных групп.
- `getAvailableGroupsForAccount(account)` — набор групп для роли.
- `handleGroupBadgeClick(event)` — меняет `ui.activeGroup`.
- `renderViewActions()` — решает, показывать ли primary/secondary action.
- `renderActionButton(button, config)` — настраивает одну action-кнопку.
- `getPrimaryAction()` — выбирает primary-действие по разделу.
- `getSecondaryAction()` — выбирает secondary-действие по разделу.
- `runPrimaryAction()` — исполняет primary-действие.
- `runSecondaryAction()` — исполняет secondary-действие.
- `setViewVisibility()` — показывает только активную секцию через `.view.active`.

#### Рендер журнала

- `renderJournal()` — общий рендер раздела журнала.
- `setJournalTableLabels()` — локализует шапку таблицы.
- `renderJournalStats()` — верхние счётчики по журналу.
- `statCard(label, value, sub, tone)` — HTML-карточка статистики.
- `renderJournalFilterOptions()` — наполняет фильтр категорий.
- `updateJournalTypeButtons()` — визуально переключает achievement/violation/all.
- `renderJournalTable()` — фильтрация, сортировка, пагинация и вывод строк журнала.

#### Рендер студентов

- `renderStudents()` — общий рендер раздела студентов.
- `renderStudentFilterOptions()` — фильтры по статусу и риску.
- `renderStudentStats()` — счётчики по студентам.
- `renderStudentFileAction(student)` — кнопка/ссылка на Word-дело.
- `renderStudentTable()` — фильтрация, сортировка, пагинация таблицы студентов.

#### Рендер мероприятий

- `renderEvents()` — общий рендер раздела мероприятий.
- `renderEventFilterOptions()` — фильтры статуса и категории.
- `renderEventStats()` — верхние счётчики мероприятий.
- `renderEventCards()` — вывод карточек мероприятий с пагинацией.

#### Аналитика и отчёты

- `renderStats()` — общий рендер аналитики.
- `renderBarChart(element, series, signed)` — строит bar chart на чистом HTML/CSS.
- `renderTopStudents()` — рейтинг положительного баланса.
- `renderAttentionStudents()` — список студентов зоны внимания.
- `renderReports()` — общий рендер отчётов и ИИ-блока.
- `buildReportText()` — собирает plain-text отчёт для печати/TXT.
- `getCurrentReportScopeKey()` — текущий scope-ключ (`группа` или `__all__`).
- `getCurrentReportScopeLabel()` — человекочитаемая подпись scope.
- `renderAiGroupReportCard()` — отображает результат ИИ-отчёта.
- `hasReportForAnotherScope()` — проверяет устаревание ИИ-отчёта при смене группы.

#### Администрирование

- `getFilteredAdminAccounts()` — фильтрует список admin-аккаунтов.
- `getLinkedStudentLabel(account)` — подпись связанного студента.
- `renderAdmin()` — полный рендер admin-вкладки.
- `renderAdminAccountModalTexts()` — локализует тексты admin-модалки.
- `populateAdminStudentOptions(selected)` — список студентов для привязки.
- `updateAdminAccountRoleState()` — меняет состояние полей формы по роли.
- `openAdminAccountModal(accountId)` — открывает форму создания/редактирования аккаунта.
- `handleAdminAccountSubmit(event)` — создаёт/обновляет аккаунт через admin API.
- `handleAdminAccountTableAction(event)` — кнопки редактирования/удаления в таблице.
- `deleteAdminAccount(accountId, accountName)` — вызывает удаление аккаунта.

#### Настройки и модальные окна

- `renderSettings()` — общий рендер раздела настроек.
- `fillProfileForm()` — заполняет форму профиля системы.
- `renderSettingsSummary()` — выводит техническую сводку по системе.
- `renderSettingsAccountList()` — показывает текущий профиль доступа и переход в admin.
- `renderModals()` — общий рендер текстов/списков модалок.
- `renderEntryModalTexts()`, `renderStudentModalTexts()`, `renderEventModalTexts()`, `renderAiModalTexts()` — локализация модальных окон.
- `updateEntryTypeButtons()` — визуальное состояние toggles записи.
- `renderStudentSelectOptions()` — список студентов для записи журнала.
- `renderEntryCategoryOptions(selected)` — категории записей.
- `renderEventSelectOptions(selected)` — список мероприятий для записи.
- `renderStudentFormSelectOptions()` — статусы/риски/статусы личного дела в форме студента.
- `renderEventFormSelectOptions()` — статусы/категории в форме события.
- `openEntryModal(entryId, eventId)` — открывает форму записи.
- `openStudentModal(studentId)` — открывает форму студента.
- `openEventModal(eventId)` — открывает форму события.
- `openModal(id)` / `closeModal(id)` — универсальные методы модальных окон.

#### Submit-логика и действия таблиц

- `handleEntrySubmit(event)` — создаёт/редактирует запись журнала.
- `handleStudentSubmit(event)` — создаёт/редактирует студента.
- `handleEventSubmit(event)` — создаёт/редактирует мероприятие.
- `handleProfileSubmit(event)` — сохраняет профиль системы.
- `handleJournalTableAction(event)` — edit/delete записи.
- `handleStudentTableAction(event)` — edit/AI/delete студента.
- `handleEventCardAction(event)` — edit/delete/create-entry-from-event.
- `handleSettingsAccountAction(event)` — переход из настроек в admin.

#### ИИ-функции

- `analyzeStudentWithAi(id)` — POST `/api/ai/student-summary`, показывает модалку анализа студента.
- `generateAiGroupReport()` — POST `/api/ai/group-report`, записывает результат в `aiGroupReportState`.
- `markdownToHtml(text)` — лёгкий markdown-renderer для ИИ-ответов.

#### Годовой план

- `renderYearPlan()` — строит editable/read-only план по месяцам и сохраняет его через `saveStateToServer`.

#### CRUD, пагинация, фильтрация, scope, экспорт

- `deleteEntry(id)` — удаляет запись журнала.
- `deleteStudent(id)` — удаляет студента с серверной проверкой связей.
- `deleteEvent(id)` — удаляет мероприятие.
- `handlePageClick(event)` — переключает страницы журнала/студентов/мероприятий.
- `renderPagination(infoEl, buttonsEl, total, page, pageSize, view)` — строит pagination UI.
- `pageButton(view, page, label, disabled, active)` — HTML одной кнопки пагинации.
- `paginate(items, page, pageSize)` — slice по странице.
- `clampPage(page, totalItems, pageSize)` — ограничивает page допустимым диапазоном.
- `getFilteredEntries()` — фильтр журнала по типу, категории, поиску.
- `getFilteredStudents()` — фильтр студентов по статусу, риску, поиску.
- `getFilteredEvents()` — фильтр мероприятий по статусу, категории, поиску.
- `getScopeStudents()` — данные студентов в рамках текущей роли/группы.
- `getScopeEntries()` — записи в рамках текущей роли/группы.
- `getScopeEvents()` — мероприятия в рамках текущей роли/группы.
- `getAllGroups()` — список групп.
- `displayGroup(group)` — подмена `__all__` на локализованную подпись.
- `getStudentBalance(studentId)` — сумма баллов студента.
- `getGroupBalanceSeries()`, `getCategorySeries()`, `getCuratorSeries()`, `getMonthlySeries()` — агрегаты для аналитики.
- `exportJournalCsv()` — выгрузка журнала.
- `exportStudentsCsv()` — выгрузка студентов.
- `downloadCsv(rows, filename)` — общая CSV-загрузка.
- `exportJson()` — выгрузка `state` в JSON.
- `handleImportFile(event)` — импорт JSON с нормализацией и сохранением.
- `restoreDemoData()` — сброс demo-состояния с сервера.
- `clearLocalChanges()` — очистка `localStorage` и повторная загрузка.
- `downloadReportTxt()` — TXT-файл текстового отчёта.
- `downloadBlob(blob, filename)` — универсальная загрузка файла.
- `openSidebar()` / `closeSidebar()` — мобильное открытие/закрытие сайдбара.
- `showToast(message)` — вывод toast-сообщения.

### 3.4. Серверные функции `server.js`

#### Базовая конфигурация

- `getAiProvider()` — выбирает провайдера по наличию ключа.
- `ensureColumn(tableName, columnName, definition)` — простая миграция SQLite-колонки.
- `loadEnvFile(filePath)` — загружает `.env` вручную, без `dotenv`.

#### Состояние и seed

- `ensureSeedState()` — создаёт начальную запись `app_state`, если БД пуста.
- `seedState()` — генерирует полное демонстрационное состояние.
- `makeStudent(...)`, `makeEvent(...)`, `makeEntry(...)` — серверные фабрики seed-данных.
- `currentDate()` — дата `YYYY-MM-DD`.
- `isPrimaryStudentGroup(group)` / `isLegacyStudentId(studentId)` / `isLegacyEventId(eventId)` — фильтрация старых данных.
- `pruneStateToPrimaryGroup(currentState)` — удаляет лишние группы и legacy-данные, оставляя `ИС22-4Б`.
- `readState()` — читает `app_state.data`, нормализует и при необходимости перезаписывает.
- `writeState(nextState)` — UPSERT в `app_state`.
- `mergeById(existingItems, incomingItems)` — слияние массивов по `id`.
- `mergeStateForSave(currentState, incomingState)` — безопасное объединение клиентских данных с серверным состоянием.

#### Нормализация и модели

- `normalizeAccountRole(role)` — приводит роль к `admin/curator/student`.
- `accountIdFromUserId(userId)` — превращает `user-...` в `acc-user-...`.
- `normalizeAccount(account)` — нормализует аккаунт.
- `defaultDemoAccounts()` — формирует встроенные demo-аккаунты.
- `hasConflictingDemoEmail(email, exceptAccountId)` — запрет пересечения с demo-email.
- `accountFromUserRow(row)` — маппинг SQLite `users` -> frontend account.
- `mergeAccountsById(...lists)` — слияние источников аккаунтов.
- `normalizeState(input)` — серверная нормализация всего состояния.
- `defaultYearPlan()` / `normalizeYearPlanMonth(m)` — модель годового плана.
- `normalizeStudent(student)` / `normalizeEvent(eventItem)` / `normalizeEntry(entry)` — серверные нормализаторы сущностей.
- `normalizeDate(value)` — нормализация даты.
- `makeId(prefix)` — генератор ID.
- `getPersonalFileDefaults(studentId)` — Word-файл для студента.
- `normalizeComparableText(value)` — нормализует строку для сравнения без учёта регистра.
- `findMatchingStudent(students, options)` / `resolveLinkedStudentId(currentState, userLike)` / `ensureStudentRecord(students, options)` — служебные методы привязки аккаунтов к студентам.
- `migrateCuratorName(value)` — перенос legacy-ФИО.
- `isDefaultAccountId(accountId)` — demo-аккаунт или нет.
- `getLinkedAccountsForStudent(currentState, student)` — ищет связанные аккаунты студента.

#### HTTP/API

- `handleApiRequest(request, response, pathname)` — центральный роутер API.
- `readJsonBody(request)` — безопасное чтение JSON тела.
- `serveStaticFile(response, pathname)` — раздача `index.html`, `app.js`, `styles.css`, docs и др.
- `applyCors(response)` — базовые CORS-заголовки.
- `respondJson(response, statusCode, payload)` — JSON-ответ.
- `respondText(response, statusCode, payload, contentType)` — текстовый/статический ответ.

#### Сессии и права

- `getHeaderActorFromRequest(request, currentState)` — читает `X-Account-Id`.
- `getActorFromRequest(request, currentState)` — комбинирует cookie-сессию и заголовок.
- `sanitizeAccount(account)` — безопасная форма аккаунта для ответа.
- `buildBootstrapState(currentState)` — публичный урезанный state для экрана входа.
- `buildStateForActor(currentState, actor)` — role-based срез state; для student отдаёт только его данные.
- `createSessionRecord(sessionData)` / `createUserSession(userId)` / `createDemoSession(accountId)` — создают серверные сессии.
- `getSession(sid)` / `destroySession(sid)` / `destroySessionsForUserIds(userIds)` — управление сессиями.
- `parseCookies(header)` / `getSid(request)` — чтение cookie.
- `getUserFromSession(request)` / `getActorFromSession(request, currentState)` / `getActorForStateRequest(request, currentState)` — определение пользователя по cookie.
- `setSessionCookie(response, sid)` / `clearSessionCookie(response)` — запись/очистка cookie.

#### Авторизация и пользователи

- `hashPassword(password)` / `verifyPassword(password, stored)` — PBKDF2-хеширование и проверка.
- `handleRegister(request, response)` — публичная регистрация закрыта, выдаёт `403`.
- `handleLoginPassword(request, response)` — логин зарегистрированного пользователя по email/паролю.
- `handleLogout(request, response)` — завершение сессии.
- `handleMe(request, response)` — отдаёт пользователя текущей сессии.
- `handleGetUsers(request, response)` — выдаёт видимый список пользователей/аккаунтов.

#### SQLite-операции

- `dbFindUserByEmail(email)` — SELECT по email.
- `dbFindUserById(id)` — SELECT по id.
- `dbCreateUser(payload)` — INSERT нового пользователя.
- `dbUpdateUserLinkedStudentId(id, linkedStudentId)` — UPDATE привязки студента.
- `dbFindUsersByLinkedStudentId(linkedStudentId)` — SELECT пользователей по студенту.
- `dbFindUsersByEmails(emails)` — SELECT по массиву email.
- `dbUpdateUser(payload)` — UPDATE пользователя.
- `dbDeleteUsersByIds(ids)` — DELETE нескольких пользователей.
- `dbGetAllUsersRaw()` — полный список пользователей из таблицы.
- `dbGetAllUsers()` — безопасный список без паролей.
- `safeUser(row)` — маппинг строки БД в безопасный API-объект.
- `getAdminAccounts(currentState)` — объединяет demo, state.accounts и `users`.
- `getUserIdFromAccountId(accountId, currentState)` — обратное получение `userId`.
- `resolveStudentLinkPayload(currentState, role, linkedStudentId, groupName)` — валидация связи аккаунта со студентом/группой.
- `upsertStateAccount(currentState, account)` — обновление аккаунта в JSON-состоянии.
- `removeStateAccount(currentState, accountId)` — удаление аккаунта из JSON-состояния.

#### Admin API

- `getAdminContext(request, response)` — допускает только `admin`.
- `handleAdminGetUsers(request, response)` — alias на выдачу аккаунтов.
- `handleAdminGetStats(request, response)` — сводка по студентам, аккаунтам, группам и рискам.
- `handleAdminGetAccounts(request, response)` — полный список доступов.
- `handleAdminCreateAccount(request, response)` — создание нового пользователя/аккаунта.
- `handleAdminUpdateAccount(request, response, accountId)` — обновление роли, email, статуса, связи со студентом.
- `handleAdminDeleteAccount(request, response, accountId)` — удаление не-demo аккаунта и его сессий.

#### ИИ

- `handleAiStudentSummary(request, response)` — ИИ-анализ одного студента.
- `handleAiGroupReport(request, response)` — ИИ-отчёт по группе/по всем группам.
- `buildAiStudentContext(currentState, student)` — контекст для анализа студента.
- `resolveAiGroupScope(currentState, requestedGroup)` — выбор текущего среза для ИИ-отчёта.
- `buildAiGroupReportContext(currentState, requestedGroup)` — агрегирует данные группы для промпта.
- `callAiProvider(provider, systemPrompt, userPrompt)` — диспетчер провайдера.
- `callGemini(systemPrompt, userPrompt)` — вызов Gemini API.
- `callGroqOrOpenAiCompat(url, apiKey, model, systemPrompt, userPrompt)` — вызов Groq/OpenAI-совместимого API.

#### Прочее API

- `handleDeleteAccount(request, response, accountId)` — старый alias удаления аккаунта, перенаправленный на admin-логику.
- `handleDeleteStudent(request, response, studentId)` — удаляет студента, связанные записи, события и кастомные аккаунты.

### 3.5. Работа с хранилищем

#### В браузере

IndexedDB не используется.

- `localStorage["scm-vr-system-v3"]` — кэш всего объекта `state`.
- `localStorage["scm-session-account-id"]` — ID последнего активного аккаунта.
- `sessionStorage["scm-auto-login"]` — временный мост после парольного входа, если `app.js` ещё не инициализирован.

CRUD по браузерному хранилищу:

- Create/Update: `persist()`, `saveSessionAccountId()`, `logout()`, `clearLocalChanges()`
- Read: `getStoredSessionAccountId()`, inline auto-login script
- Delete: `saveSessionAccountId("")`, `clearLocalChanges()`

#### На сервере

- Главный state хранится в таблице `app_state` как один JSON-документ.
- Аккаунты пользователей хранятся отдельно в таблице `users`.
- Сессии хранятся только в оперативной памяти процесса Node.js (`Map sessions`).

## 4. База данных

### 4.1. Общая информация

- Имя файла БД: `data/scm.sqlite`
- Движок: `SQLite`
- Доступ: `DatabaseSync` из `node:sqlite`
- Явная версия схемы не ведётся.
- Механизм миграции: точечная функция `ensureColumn(...)`
- `object stores` отсутствуют, потому что это не `IndexedDB`, а `SQLite`

### 4.2. Таблицы

#### `app_state`

- Назначение: хранит всё прикладное состояние как JSON
- Поля:
  - `id INTEGER PRIMARY KEY CHECK (id = 1)`
  - `data TEXT NOT NULL`
  - `updated_at TEXT NOT NULL`
- Ключ: `id = 1`
- Индексы: только `PRIMARY KEY`

Пример `data`:

```json
{
  "preferences": { "language": "ru", "theme": "light" },
  "session": { "accountId": "" },
  "profile": {
    "collegeName": "SCM College",
    "curatorName": "Сауле Бактыбаевна",
    "curatorRole": "Куратор группы ИС22-4Б",
    "semester": "2025-2026 учебный год",
    "reportNote": "..."
  },
  "accounts": [],
  "students": [],
  "events": [],
  "entries": [],
  "yearPlan": []
}
```

#### `users`

- Назначение: хранит зарегистрированных пользователей для парольного входа
- Поля:
  - `id TEXT PRIMARY KEY`
  - `name TEXT NOT NULL`
  - `email TEXT NOT NULL UNIQUE`
  - `role TEXT NOT NULL DEFAULT 'student'`
  - `group_name TEXT NOT NULL DEFAULT ''`
  - `linked_student_id TEXT NOT NULL DEFAULT ''`
  - `password_hash TEXT NOT NULL`
  - `created_at TEXT NOT NULL`
  - `is_active INTEGER NOT NULL DEFAULT 1`
- Ключ: `id`
- Индекс/ограничение: `UNIQUE(email)`

Пример записи:

```json
{
  "id": "user-1712345678901-a1b2c3d4",
  "name": "Иван Иванов",
  "email": "ivan@scm.local",
  "role": "student",
  "group_name": "ИС22-4Б",
  "linked_student_id": "is22b-15",
  "password_hash": "pbkdf2$...",
  "created_at": "2026-05-23T10:15:00.000Z",
  "is_active": 1
}
```

### 4.3. Загрузка и сохранение данных

- При старте `server.js` создаёт таблицы, вызывает `ensureColumn("users", "is_active", ...)` и `ensureSeedState()`.
- `readState()` читает JSON из `app_state`, нормализует его и очищает legacy-данные.
- `writeState()` записывает state обратно через `INSERT ... ON CONFLICT DO UPDATE`.
- Пользователи читаются и пишутся через набор `db*`-функций.
- Клиент вызывает:
  - `GET /api/bootstrap` до входа,
  - `GET /api/state` после входа,
  - `PUT /api/state` при сохранении изменений,
  - admin API для аккаунтов.

## 5. Роутинг / навигация

URL-роутер на клиенте не используется. Это одностраничное приложение с ручным переключением секций.

- Активный раздел хранится в `ui.activeView`.
- Нажатие на кнопку сайдбара в `bindEvents()` меняет `ui.activeView`.
- `renderShell()` обновляет заголовки и активную кнопку навигации.
- `setViewVisibility()` проходит по `.view` и оставляет активным только `#view-${ui.activeView}`.
- Роли влияют на доступность разделов:
  - `student` не видит `admin` и `settings`
  - `admin` видит `admin`
  - `curator` не видит `admin`, но видит `settings`

Серверный API-роутинг сосредоточен в `handleApiRequest(...)`.

## 6. Пагинация и фильтры

### Пагинация

- Переменные:
  - `JOURNAL_PAGE_SIZE = 6`
  - `STUDENT_PAGE_SIZE = 6`
  - `EVENT_PAGE_SIZE = 6`
  - текущие страницы: `ui.pages.journal`, `ui.pages.students`, `ui.pages.events`, `ui.pages.admin`
- Логика:
  - `renderJournalTable()`, `renderStudentTable()`, `renderEventCards()` сначала фильтруют данные
  - затем вызывают `clampPage(...)`
  - затем `paginate(...)`
  - затем `renderPagination(...)`
- `handlePageClick(event)` читает `data-view` и `data-page`, меняет соответствующую страницу и перерисовывает нужный раздел

### Фильтры

- Журнал:
  - `ui.filters.journalType`
  - `ui.filters.journalCategory`
  - `ui.filters.journalSearch`
- Студенты:
  - `ui.filters.studentStatus`
  - `ui.filters.studentRisk`
  - `ui.filters.studentSearch`
- Мероприятия:
  - `ui.filters.eventStatus`
  - `ui.filters.eventCategory`
  - `ui.filters.eventSearch`
- Администрирование:
  - `ui.filters.adminRole`
  - `ui.filters.adminSource`
  - `ui.filters.adminActive`
  - `ui.filters.adminSearch`

Фильтрация выполняется функциями:

- `getFilteredEntries()`
- `getFilteredStudents()`
- `getFilteredEvents()`
- `getFilteredAdminAccounts()`

Дополнительно есть логика scope:

- `getScopeStudents()`
- `getScopeEntries()`
- `getScopeEvents()`

Они режут данные по текущей группе и роли пользователя ещё до обычной фильтрации.

## 7. Пользовательские настройки

### Изменяемые параметры

- Язык интерфейса: `ru`, `kz`, `en`
- Тема: `light`, `dark`
- Профиль системы:
  - `collegeName`
  - `curatorName`
  - `curatorRole`
  - `semester`
  - `reportNote`
- Через admin:
  - создание аккаунтов
  - роль
  - активность
  - группа
  - связанный студент

### Где хранятся

- в `state.preferences`
- в `state.profile`
- дублируются в `localStorage`
- серверная истина хранится в `app_state`

### Как применяются

- язык: `t(...)` + `renderAll()`
- тема: `document.body.dataset.theme`
- профиль: выводится в сайдбаре, topbar и отчётах
- admin-настройки аккаунтов: через `adminPanelState` и соответствующие API

## 8. Важные технические детали

### Анимации

- `@keyframes fadeIn` — плавное появление элементов/модалок
- класс `.animate-in` применяется к модальным окнам

### Адаптивность

- breakpoints:
  - `1260px`
  - `1024px`
  - `760px`
  - `768px` для годового плана
- мобильная версия:
  - скрывает сайдбар за off-canvas
  - показывает `#menuButton`
  - переводит сетки в одну колонку

### Печать

- есть `@media print`
- для печати скрываются сайдбар, topbar, лишние view и toast
- печатается раздел `#view-reports`

### Визуальная система

- цвета вынесены в CSS custom properties (`:root`)
- тёмная тема на `body[data-theme="dark"]`
- `Unbounded` используется для заголовков
- `Golos Text` используется для основного текста

### ИИ

- Анализ студента: `/api/ai/student-summary`
- Отчёт по группе: `/api/ai/group-report`
- Клиентский markdown рендерится собственной функцией `markdownToHtml(...)`
- При отсутствии ключа сервер отдаёт понятное сообщение, остальная система продолжает работать

### Ошибки и защита

- клиент: `apiRequest()` выбрасывает `Error` с серверным сообщением
- сервер: большинство handler-ов обёрнуты проверками ролей и `try/catch`
- отключена публичная регистрация
- demo-вход проходит через серверную cookie-сессию, а не только через `X-Account-Id`
- неактивный аккаунт не может войти по паролю
- demo-аккаунты защищены от удаления и изменения через admin API

## 9. Инструкция по запуску

Открывать `index.html` двойным кликом не рекомендуется.

Правильный запуск:

1. Открыть папку проекта
2. Запустить `start-server.bat`
3. Либо выполнить:

```powershell
npm start
```

4. Открыть в браузере:

```text
http://127.0.0.1:8080
```

Дополнительно:

- для ИИ нужен `.env` рядом с `server.js`
- можно указать любой из ключей:

```env
GEMINI_API_KEY=...
GROQ_API_KEY=...
OPENAI_API_KEY=...
SCM_OPENAI_MODEL=gpt-5
```

- smoke-проверка:

```bat
smoke-test.bat
```

или

```powershell
node scripts\smoke-test.js
```

## 10. Возможные проблемы и пути улучшения

### Потенциальные узкие места

- `app.js` очень большой и монолитный; его сложно сопровождать без разбиения на модули.
- `server.js` тоже совмещает статический сервер, API, auth, admin, AI и SQLite-слой в одном файле.
- Основной state хранится в `app_state` как один большой JSON; это удобно для демо, но плохо масштабируется для реальной многопользовательской системы.
- Сессии хранятся в памяти процесса; после перезапуска сервера все cookie-сессии становятся недействительными.
- `auth.js` остался в проекте как архивный модуль и может путать нового разработчика.
- Нет полноценной схемы версионирования БД (`user_version`, отдельные migrations).
- Нет unit/integration test-пакета; есть только smoke-test.
- Используется `color-mix()` в CSS, значит нужен современный браузер.
- Встроенный inline-скрипт входа в `index.html` частично дублирует ответственность `app.js`.

### Что стоит улучшить дальше

- Разделить `app.js` на модули:
  - `state.js`
  - `render/*.js`
  - `api.js`
  - `admin.js`
  - `ai.js`
- Разделить `server.js` на:
  - `routes`
  - `services`
  - `db`
  - `auth`
  - `ai`
- Перенести студентов, события и записи из JSON-поля `app_state` в нормализованные SQLite-таблицы.
- Добавить аудит действий администратора и куратора.
- Добавить отдельный лог ИИ-запросов.
- Сделать постоянное хранение сессий в БД или Redis.
- Добавить валидацию схем через `zod`/`yup` или аналогичный слой.
- Убрать legacy `auth.js` или пометить его ещё заметнее как неиспользуемый.
- Добавить экспорт PDF-отчёта.
- Развить ИИ-блоки:
  - план сопровождения студента,
  - генератор текста отчёта комиссии,
  - рекомендации по мероприятиям,
  - weekly summary по группе.

## Краткий вывод

Текущая версия SCM — это локальное одностраничное приложение на `vanilla JS + Node.js + SQLite`, оптимизированное под демонстрацию и защиту. Сильные стороны — автономность, понятная структура экранов, role-based доступ, работающий admin-модуль, экспорт, годовой план и ИИ-функции. Главный технический долг — монолитность клиентского и серверного кода и хранение предметных данных внутри одного JSON-state в SQLite.
