/**
 * auth.js — Модуль регистрации и входа по паролю
 *
 * Подключается в server.js одной строкой:
 *   const auth = require("./auth");
 *
 * Добавляет 4 новых маршрута, не затрагивая существующий код:
 *   POST /api/auth/register        — регистрация (только куратор)
 *   POST /api/auth/login-password  — вход по email + пароль
 *   POST /api/auth/logout          — выход (удаляет сессию)
 *   GET  /api/auth/me              — текущий пользователь сессии
 *
 * Данные: data/users.json
 * Сессии: в памяти (Map), cookie SCM_SID
 */

"use strict";

const fs   = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

// ─── bcrypt (чистый JS, без нативных модулей) ────────────────────────────────
// Используем встроенный crypto для PBKDF2 вместо native bcrypt,
// чтобы не требовать компиляцию при npm install.
// Формат хеша: "pbkdf2$<iterations>$<salt_hex>$<hash_hex>"

const PBKDF2_ITERATIONS = 100_000;
const PBKDF2_KEYLEN     = 64;
const PBKDF2_DIGEST     = "sha512";

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .pbkdf2Sync(password, salt, PBKDF2_ITERATIONS, PBKDF2_KEYLEN, PBKDF2_DIGEST)
    .toString("hex");
  return `pbkdf2$${PBKDF2_ITERATIONS}$${salt}$${hash}`;
}

function verifyPassword(password, stored) {
  try {
    const [, iter, salt, expected] = stored.split("$");
    const actual = crypto
      .pbkdf2Sync(password, salt, Number(iter), PBKDF2_KEYLEN, PBKDF2_DIGEST)
      .toString("hex");
    // Постоянное по времени сравнение (защита от timing attack)
    return crypto.timingSafeEqual(
      Buffer.from(actual,   "hex"),
      Buffer.from(expected, "hex"),
    );
  } catch {
    return false;
  }
}

// ─── Хранилище пользователей (data/users.json) ───────────────────────────────

const DATA_DIR  = path.join(__dirname, "data");
const USERS_PATH = path.join(DATA_DIR, "users.json");

function loadUsers() {
  try {
    if (!fs.existsSync(USERS_PATH)) return [];
    return JSON.parse(fs.readFileSync(USERS_PATH, "utf8"));
  } catch {
    return [];
  }
}

function saveUsers(users) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(USERS_PATH, JSON.stringify(users, null, 2), "utf8");
}

function findUserByEmail(email) {
  return loadUsers().find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
}

function findUserById(id) {
  return loadUsers().find(u => u.id === id) || null;
}

// ─── Сессии (in-memory Map) ───────────────────────────────────────────────────
// Формат записи: { userId, createdAt }
// Ключ: случайная строка (session id)

const sessions = new Map();
const SESSION_COOKIE = "SCM_SID";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 дней

function createSession(userId) {
  const sid = crypto.randomBytes(32).toString("hex");
  sessions.set(sid, { userId, createdAt: Date.now() });
  return sid;
}

function getSession(sid) {
  if (!sid) return null;
  const session = sessions.get(sid);
  if (!session) return null;
  if (Date.now() - session.createdAt > SESSION_TTL_MS) {
    sessions.delete(sid);
    return null;
  }
  return session;
}

function destroySession(sid) {
  sessions.delete(sid);
}

// ─── Вспомогательные ─────────────────────────────────────────────────────────

function parseCookies(cookieHeader) {
  const result = {};
  if (!cookieHeader) return result;
  cookieHeader.split(";").forEach(pair => {
    const [key, ...rest] = pair.trim().split("=");
    result[key.trim()] = decodeURIComponent(rest.join("=").trim());
  });
  return result;
}

function getSidFromRequest(request) {
  const cookies = parseCookies(request.headers["cookie"] || "");
  return cookies[SESSION_COOKIE] || null;
}

function setSessionCookie(response, sid) {
  response.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=${sid}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`,
  );
}

function clearSessionCookie(response) {
  response.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0`,
  );
}

function sanitizeUser(user) {
  // Никогда не отдаём хеш пароля клиенту
  const { passwordHash: _omit, ...safe } = user;
  return safe;
}

async function readJsonBody(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  if (!chunks.length) return {};
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

function respondJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(payload));
}

// ─── Валидация ────────────────────────────────────────────────────────────────

const ALLOWED_ROLES = ["curator", "student"];

function validateRegisterBody(body) {
  const errors = [];
  if (!body.name || String(body.name).trim().length < 2)
    errors.push("name: минимум 2 символа");
  if (!body.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email))
    errors.push("email: некорректный формат");
  const password = String(body.password || "");
  if (password.length < 8)
    errors.push("password: минимум 8 символов");
  if (!/[A-ZА-ЯЁӘҒҚҢӨҰҮҺІ]/u.test(password))
    errors.push("password: нужна хотя бы одна заглавная буква");
  if (!/[^\p{L}\p{N}\s]/u.test(password))
    errors.push("password: нужен хотя бы один специальный знак");
  if (body.role && !ALLOWED_ROLES.includes(body.role))
    errors.push(`role: допустимые значения — ${ALLOWED_ROLES.join(", ")}`);
  return errors;
}

// ─── Маршруты ─────────────────────────────────────────────────────────────────

/**
 * POST /api/auth/register
 * Тело: { name, email, password, role?, linkedStudentId? }
 * Доступ: только авторизованный куратор (через сессию ИЛИ X-Account-Id)
 *
 * Возвращает: { ok: true, user }
 */
async function handleRegister(request, response) {
  // Проверяем, что вызывает куратор (через новую сессию или старый заголовок)
  const callerRole = getCallerRole(request);
  if (callerRole !== "curator") {
    respondJson(response, 403, { error: "Регистрацию новых пользователей может выполнять только куратор." });
    return;
  }

  let body;
  try {
    body = await readJsonBody(request);
  } catch {
    respondJson(response, 400, { error: "Некорректный JSON" });
    return;
  }

  const errors = validateRegisterBody(body);
  if (errors.length) {
    respondJson(response, 400, { error: errors.join("; ") });
    return;
  }

  const email = String(body.email).trim().toLowerCase();

  if (findUserByEmail(email)) {
    respondJson(response, 409, { error: "Пользователь с таким email уже существует." });
    return;
  }

  const users = loadUsers();
  const newUser = {
    id:              `user-${Date.now()}-${crypto.randomBytes(4).toString("hex")}`,
    name:            String(body.name).trim(),
    email,
    role:            ALLOWED_ROLES.includes(body.role) ? body.role : "student",
    linkedStudentId: String(body.linkedStudentId || ""),
    passwordHash:    hashPassword(String(body.password)),
    createdAt:       new Date().toISOString(),
  };

  users.push(newUser);
  saveUsers(users);

  console.log(`[auth] Зарегистрирован новый пользователь: ${newUser.email} (${newUser.role})`);
  respondJson(response, 201, { ok: true, user: sanitizeUser(newUser) });
}

/**
 * POST /api/auth/login-password
 * Тело: { email, password }
 * Возвращает: { ok: true, user } + устанавливает cookie SCM_SID
 */
async function handleLoginPassword(request, response) {
  let body;
  try {
    body = await readJsonBody(request);
  } catch {
    respondJson(response, 400, { error: "Некорректный JSON" });
    return;
  }

  const email    = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (!email || !password) {
    respondJson(response, 400, { error: "Необходимо указать email и пароль." });
    return;
  }

  const user = findUserByEmail(email);

  // Одинаковое сообщение при неверном email или пароле (защита от перебора)
  if (!user || !verifyPassword(password, user.passwordHash)) {
    respondJson(response, 401, { error: "Неверный email или пароль." });
    return;
  }

  const sid = createSession(user.id);
  setSessionCookie(response, sid);

  console.log(`[auth] Вход выполнен: ${user.email} (${user.role})`);
  respondJson(response, 200, { ok: true, user: sanitizeUser(user) });
}

/**
 * POST /api/auth/logout
 * Удаляет сессию и очищает cookie.
 */
async function handleLogout(request, response) {
  const sid = getSidFromRequest(request);
  if (sid) destroySession(sid);
  clearSessionCookie(response);
  respondJson(response, 200, { ok: true });
}

/**
 * GET /api/auth/me
 * Возвращает текущего пользователя по cookie сессии.
 */
async function handleMe(request, response) {
  const sid     = getSidFromRequest(request);
  const session = getSession(sid);

  if (!session) {
    respondJson(response, 401, { error: "Сессия не найдена или истекла." });
    return;
  }

  const user = findUserById(session.userId);
  if (!user) {
    destroySession(sid);
    clearSessionCookie(response);
    respondJson(response, 401, { error: "Пользователь не найден." });
    return;
  }

  respondJson(response, 200, { ok: true, user: sanitizeUser(user) });
}

// ─── Определение роли вызывающего (сессия ИЛИ старый X-Account-Id) ───────────

function getCallerRole(request) {
  // Новый способ: cookie-сессия
  const sid     = getSidFromRequest(request);
  const session = getSession(sid);
  if (session) {
    const user = findUserById(session.userId);
    if (user) return user.role;
  }

  // Старый способ: X-Account-Id (обратная совместимость)
  const accountId = request.headers["x-account-id"] || "";
  if (accountId === "acc-curator") return "curator";

  return null;
}

// ─── Главная точка входа — вызывается из handleApiRequest ────────────────────

/**
 * Пытается обработать запрос как auth-маршрут.
 * Возвращает true, если маршрут был найден и обработан.
 * Возвращает false, если маршрут не относится к auth (caller продолжает свою логику).
 */
async function handleAuthRoute(request, response, pathname) {
  if (pathname === "/api/auth/register" && request.method === "POST") {
    await handleRegister(request, response);
    return true;
  }

  if (pathname === "/api/auth/login-password" && request.method === "POST") {
    await handleLoginPassword(request, response);
    return true;
  }

  if (pathname === "/api/auth/logout" && request.method === "POST") {
    await handleLogout(request, response);
    return true;
  }

  if (pathname === "/api/auth/me" && request.method === "GET") {
    await handleMe(request, response);
    return true;
  }

  return false;
}

module.exports = { handleAuthRoute };
