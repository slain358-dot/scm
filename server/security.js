const crypto = require("node:crypto");

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 100_000, 64, "sha512").toString("hex");
  return `pbkdf2$100000$${salt}$${hash}`;
}

function verifyPassword(password, stored) {
  try {
    const [, iterations, salt, expected] = stored.split("$");
    const actual = crypto.pbkdf2Sync(password, salt, Number(iterations), 64, "sha512").toString("hex");
    return crypto.timingSafeEqual(Buffer.from(actual, "hex"), Buffer.from(expected, "hex"));
  } catch {
    return false;
  }
}

function parseCookies(header = "") {
  const cookies = {};
  header.split(";").forEach((pair) => {
    const [key, ...valueParts] = pair.trim().split("=");
    if (key) {
      cookies[key] = decodeURIComponent(valueParts.join("=").trim());
    }
  });
  return cookies;
}

function createSessionStore(options = {}) {
  const cookieName = options.cookieName || "SCM_SID";
  const ttlMs = options.ttlMs || 7 * 24 * 60 * 60 * 1000;
  const sessions = new Map();

  function createSessionRecord(sessionData = {}) {
    const sid = crypto.randomBytes(32).toString("hex");
    sessions.set(sid, { ...sessionData, createdAt: Date.now() });
    return sid;
  }

  function createUserSession(userId) {
    return createSessionRecord({ userId: String(userId || "").trim() });
  }

  function createDemoSession(accountId) {
    return createSessionRecord({ demoAccountId: String(accountId || "").trim() });
  }

  function getSession(sid) {
    if (!sid) {
      return null;
    }
    const session = sessions.get(sid);
    if (!session) {
      return null;
    }
    if (Date.now() - session.createdAt > ttlMs) {
      sessions.delete(sid);
      return null;
    }
    return session;
  }

  function destroySession(sid) {
    sessions.delete(sid);
  }

  function destroySessionsForUserIds(userIds = []) {
    const targets = new Set(userIds.map((id) => String(id || "").trim()).filter(Boolean));
    for (const [sid, session] of sessions.entries()) {
      if (targets.has(String(session.userId || ""))) {
        sessions.delete(sid);
      }
    }
  }

  function getSid(request) {
    return parseCookies(request.headers.cookie || "")[cookieName] || null;
  }

  function setSessionCookie(response, sid) {
    response.setHeader(
      "Set-Cookie",
      `${cookieName}=${sid}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${Math.floor(ttlMs / 1000)}`
    );
  }

  function clearSessionCookie(response) {
    response.setHeader("Set-Cookie", `${cookieName}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0`);
  }

  return {
    clearSessionCookie,
    createDemoSession,
    createUserSession,
    destroySession,
    destroySessionsForUserIds,
    getSession,
    getSid,
    setSessionCookie,
  };
}

module.exports = { createSessionStore, hashPassword, verifyPassword };
