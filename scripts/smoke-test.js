const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const PORT = Number(process.env.SCM_PORT || 8130);
const BASE = `http://127.0.0.1:${PORT}`;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createCookieJar() {
  let cookie = "";
  return {
    apply(headers = {}) {
      return cookie ? { ...headers, Cookie: cookie } : headers;
    },
    remember(response) {
      const raw = response.headers.get("set-cookie");
      if (raw) {
        cookie = raw.split(";")[0];
      }
    },
  };
}

async function request(pathname, options = {}, jar = null) {
  const headers = {
    Accept: "application/json",
    ...(options.headers || {}),
  };
  const response = await fetch(`${BASE}${pathname}`, {
    ...options,
    headers: jar ? jar.apply(headers) : headers,
  });
  if (jar) {
    jar.remember(response);
  }
  const text = await response.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  return { response, status: response.status, json, text };
}

async function waitForServer() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const result = await request("/api/health");
      if (result.status === 200) {
        return;
      }
    } catch {
      // Retry until server is ready.
    }
    await delay(500);
  }
  throw new Error("Сервер не запустился вовремя.");
}

async function main() {
  const server = spawn(process.execPath, ["server.js"], {
    cwd: ROOT,
    env: {
      ...process.env,
      SCM_PORT: String(PORT),
    },
    stdio: ["ignore", "pipe", "pipe"],
  });

  let stderr = "";
  server.stderr.on("data", (chunk) => {
    stderr += chunk.toString("utf8");
  });

  const createdAccountIds = [];
  const demoAdminJar = createCookieJar();

  try {
    await waitForServer();

    const health = await request("/api/health");
    assert.equal(health.status, 200, "health must return 200");

    const bootstrap = await request("/api/bootstrap");
    assert.equal(bootstrap.status, 200, "bootstrap must return 200");
    assert.equal(bootstrap.json.state.accounts.length, 5, "bootstrap must expose 5 demo accounts");
    assert.equal(bootstrap.json.state.events.length, 0, "bootstrap must not expose events anonymously");
    assert.equal(bootstrap.json.state.entries.length, 0, "bootstrap must not expose entries anonymously");

    const anonymousState = await request("/api/state");
    assert.equal(anonymousState.status, 401, "anonymous state access must be blocked");

    const spoofedAdminStats = await request("/api/admin/stats", {
      headers: {
        "X-Account-Id": "acc-admin",
      },
    });
    assert.equal(spoofedAdminStats.status, 403, "header spoof must not grant admin access");

    const demoAdminLogin = await request("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        accountId: "acc-admin",
      }),
    }, demoAdminJar);
    assert.equal(demoAdminLogin.status, 200, "demo admin must log in through server session");

    const adminStats = await request("/api/admin/stats", {
      headers: {
        "X-Account-Id": "acc-admin",
      },
    }, demoAdminJar);
    assert.equal(adminStats.status, 200, "admin stats must return 200");
    assert.ok(adminStats.json.stats.groups.includes("ИС22-4Б"), "primary study group must remain available");

    const adminState = await request("/api/state", {
      headers: {
        "X-Account-Id": "acc-admin",
      },
    }, demoAdminJar);
    assert.equal(adminState.status, 200, "admin state must return 200");
    assert.equal(
      adminState.json.state.students.filter((student) => String(student.id || "").startsWith("legacy-")).length,
      0,
      "legacy seeded students must be removed",
    );
    assert.ok(
      adminState.json.state.students.every((student) => ["none", "college", "city"].includes(student.accountingStatus)),
      "accounting statuses must use none, college, or city",
    );
    assert.ok(
      adminState.json.state.students.every((student) => ["urban", "nonresident"].includes(student.registrationType)),
      "registration types must use urban or nonresident",
    );
    assert.ok(
      adminState.json.state.students.every((student) => ["none", "care"].includes(student.orphanStatus)),
      "parental-care status must not contain the removed orphan option",
    );
    const mainGroupStudents = adminState.json.state.students.filter((student) => student.group === "ИС22-4Б");
    assert.equal(mainGroupStudents.length, 25, "ИС22-4Б must contain the approved 25-person roster");
    assert.ok(mainGroupStudents.every((student) => student.address.startsWith("г. Алматы")), "all ИС22-4Б addresses must be in Almaty");
    ["is22b-13", "is22b-15"].forEach((studentId) => {
      const student = mainGroupStudents.find((item) => item.id === studentId);
      assert.ok(student, `${studentId} must exist`);
      assert.equal(student.status, "active", `${studentId} must remain active`);
      assert.equal(student.risk, "low", `${studentId} must remain low risk`);
      assert.equal(student.familyStatus, "standard", `${studentId} must remain from a standard family`);
      assert.equal(student.accountingStatus, "none", `${studentId} must not be on a register`);
      assert.equal(student.orphanStatus, "none", `${studentId} must not have a care status`);
    });
    const attendanceMonths = adminState.json.state.groupWorkspaces?.["ИС22-4Б"]?.curatorRecords?.attendance?.months || {};
    assert.ok(Object.keys(attendanceMonths["2025-09"] || {}).length === 25, "September attendance must be prefilled for 25 students");
    assert.deepEqual(attendanceMonths["2026-06"] || {}, {}, "June attendance must remain empty");
    assert.ok(
      Object.entries(attendanceMonths).filter(([month]) => month !== "2026-06").every(([, students]) =>
        Object.values(students || {}).every((days) => Object.values(days || {}).every((mark) => ["+", "-"].includes(mark)))
      ),
      "attendance marks must use only plus and minus",
    );

    const deputyJar = createCookieJar();
    const deputyLogin = await request("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        accountId: "acc-college-admin",
      }),
    }, deputyJar);
    assert.equal(deputyLogin.status, 200, "deputy director demo profile must log in");
    assert.equal(
      deputyLogin.json.account.name,
      "Абдраимова Асыл Адильмуратовна",
      "deputy director profile must expose the configured full name",
    );

    const deputyState = await request("/api/state", {
      headers: {
        "X-Account-Id": "acc-college-admin",
      },
    }, deputyJar);
    assert.equal(deputyState.status, 200, "deputy director must receive college-wide state");
    const deputyGroups = new Set(deputyState.json.state.students.map((student) => student.group));
    ["ИС22-4Б", "П23-2А", "ИС23-3А", "П22-4Г"].forEach((group) => {
      assert.ok(deputyGroups.has(group), `deputy director must see ${group}`);
    });
    assert.ok(!deputyGroups.has("ВТ24-1А"), "legacy ВТ24-1А group must be migrated");

    const deputyWrite = await request("/api/state", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Account-Id": "acc-college-admin",
      },
      body: JSON.stringify({ state: deputyState.json.state }),
    }, deputyJar);
    assert.equal(deputyWrite.status, 403, "deputy director must not modify state");

    const deputyAdminStats = await request("/api/admin/stats", {
      headers: {
        "X-Account-Id": "acc-college-admin",
      },
    }, deputyJar);
    assert.equal(deputyAdminStats.status, 403, "deputy director must not access account administration");

    const mismatchedDemoHeader = await request("/api/admin/stats", {
      headers: {
        "X-Account-Id": "acc-curator",
      },
    }, demoAdminJar);
    assert.equal(mismatchedDemoHeader.status, 403, "session/header mismatch must be blocked");

    const authUsersAdmin = await request("/api/auth/users", {
      headers: {
        "X-Account-Id": "acc-admin",
      },
    }, demoAdminJar);
    assert.equal(authUsersAdmin.status, 200, "admin-only compatibility route must remain available");

    const demoCuratorJar = createCookieJar();
    const demoCuratorLogin = await request("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        accountId: "acc-curator",
      }),
    }, demoCuratorJar);
    assert.equal(demoCuratorLogin.status, 200, "demo curator must log in through server session");

    const curatorStats = await request("/api/admin/stats", {
      headers: {
        "X-Account-Id": "acc-curator",
      },
    }, demoCuratorJar);
    assert.equal(curatorStats.status, 403, "curator must not access admin stats");

    const authUsersCurator = await request("/api/auth/users", {
      headers: {
        "X-Account-Id": "acc-curator",
      },
    }, demoCuratorJar);
    assert.equal(authUsersCurator.status, 403, "curator must not access admin-only compatibility route");

    const curatorState = await request("/api/state", {
      headers: {
        "X-Account-Id": "acc-curator",
      },
    }, demoCuratorJar);
    assert.equal(curatorState.status, 200, "curator state must be available");
    const curatorGroup = "ИС22-4Б";
    const curatorWorkspace = curatorState.json.state.groupWorkspaces[curatorGroup];
    const originalCuratorRecords = curatorWorkspace.curatorRecords || {};
    const persistenceMarker = `smoke-${Date.now()}`;
    const preventionMarker = `prevention-${Date.now()}`;
    const saveCuratorRecords = await request("/api/state", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Account-Id": "acc-curator",
      },
      body: JSON.stringify({
        state: {
          ...curatorState.json.state,
          groupWorkspaces: {
            ...curatorState.json.state.groupWorkspaces,
            [curatorGroup]: {
              ...curatorWorkspace,
              curatorRecords: {
                ...originalCuratorRecords,
                smokeMarker: persistenceMarker,
                prevention: [
                  ...(Array.isArray(originalCuratorRecords.prevention) ? originalCuratorRecords.prevention : []),
                  {
                    id: preventionMarker,
                    studentId: curatorState.json.state.students[0]?.id || "",
                    category: "lateness",
                    description: "Smoke-test prevention record",
                    occurrences: 1,
                    measure: "conversation",
                    status: "monitoring",
                    date: "2026-06-20",
                    followUpDate: "",
                    result: "",
                  },
                ],
              },
            },
          },
        },
      }),
    }, demoCuratorJar);
    assert.equal(saveCuratorRecords.status, 200, "curator records must be saved");

    const persistedCuratorState = await request("/api/state", {
      headers: {
        "X-Account-Id": "acc-curator",
      },
    }, demoCuratorJar);
    assert.equal(
      persistedCuratorState.json.state.groupWorkspaces[curatorGroup].curatorRecords.smokeMarker,
      persistenceMarker,
      "attendance and social-document data must survive a state reload",
    );
    assert.ok(
      persistedCuratorState.json.state.groupWorkspaces[curatorGroup].curatorRecords.prevention
        .some((item) => item.id === preventionMarker),
      "prevention records must survive a state reload",
    );

    const restoreCuratorRecords = await request("/api/state", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Account-Id": "acc-curator",
      },
      body: JSON.stringify({
        state: {
          ...persistedCuratorState.json.state,
          groupWorkspaces: {
            ...persistedCuratorState.json.state.groupWorkspaces,
            [curatorGroup]: {
              ...persistedCuratorState.json.state.groupWorkspaces[curatorGroup],
              curatorRecords: originalCuratorRecords,
            },
          },
        },
      }),
    }, demoCuratorJar);
    assert.equal(restoreCuratorRecords.status, 200, "curator records cleanup must succeed");

    const demoStudentJar = createCookieJar();
    const demoStudentLogin = await request("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        accountId: "acc-student-kenesarin",
      }),
    }, demoStudentJar);
    assert.equal(demoStudentLogin.status, 200, "demo student must log in through server session");

    const demoStudentState = await request("/api/state", {
      headers: {
        "X-Account-Id": "acc-student-kenesarin",
      },
    }, demoStudentJar);
    assert.equal(demoStudentState.status, 200, "demo student state must be available");
    assert.ok(
      demoStudentState.json.state.students.length > 1,
      "student must receive group contacts for peer chat"
    );
    assert.ok(
      demoStudentState.json.state.students.every((student) => student.group === "ИС22-4Б"),
      "student peer chat contacts must be limited to own group"
    );
    assert.ok(
      demoStudentState.json.state.entries.every((entry) => entry.studentId === "is22b-15"),
      "student journal entries must remain limited to own card"
    );

    const register = await request("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "Public User",
        email: "public.user@example.com",
        password: "Admin123!",
        role: "student",
      }),
    });
    assert.equal(register.status, 403, "public registration must be disabled");

    const unique = Date.now();
    const weakPasswordCreate = await request("/api/admin/accounts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Account-Id": "acc-admin",
      },
      body: JSON.stringify({
        name: "Weak Password User",
        email: `weak.password.${unique}@scm.local`,
        password: "weakpass",
        role: "student",
        group: "ИС22-4Б",
        isActive: true,
      }),
    }, demoAdminJar);
    assert.equal(weakPasswordCreate.status, 400, "admin API must reject passwords without uppercase and special characters");

    const create = await request("/api/admin/accounts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Account-Id": "acc-admin",
      },
      body: JSON.stringify({
        name: "Smoke Curator",
        email: `smoke.curator.${unique}@scm.local`,
        password: "Admin123!",
        role: "curator",
        group: "ИС22-4Б",
        isActive: true,
      }),
    }, demoAdminJar);
    assert.equal(create.status, 201, "admin must create accounts");
    const createdAccountId = create.json.account.id;
    createdAccountIds.push(createdAccountId);

    const jar = createCookieJar();
    const login = await request("/api/auth/login-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: `smoke.curator.${unique}@scm.local`,
        password: "Admin123!",
      }),
    }, jar);
    assert.equal(login.status, 200, "created account must log in");

    const registeredState = await request("/api/state", {}, jar);
    assert.equal(registeredState.status, 200, "registered user session must access state");

    const deactivate = await request(`/api/admin/accounts/${encodeURIComponent(createdAccountId)}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "X-Account-Id": "acc-admin",
      },
      body: JSON.stringify({
        isActive: false,
      }),
    }, demoAdminJar);
    assert.equal(deactivate.status, 200, "admin must deactivate account");

    const inactiveLogin = await request("/api/auth/login-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: `smoke.curator.${unique}@scm.local`,
        password: "Admin123!",
      }),
    });
    assert.equal(inactiveLogin.status, 403, "inactive account must not log in");

    const emptyGroup = `SMOKE-${unique}`;
    const createEmptyGroup = await request("/api/admin/accounts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Account-Id": "acc-admin",
      },
      body: JSON.stringify({
        name: "Empty Group Curator",
        email: `empty.group.${unique}@scm.local`,
        password: "Admin123!",
        role: "curator",
        group: emptyGroup,
        createGroup: true,
        isActive: true,
      }),
    }, demoAdminJar);
    assert.equal(createEmptyGroup.status, 201, "admin must create a curator with a new group");
    const emptyGroupAccountId = createEmptyGroup.json.account.id;
    createdAccountIds.push(emptyGroupAccountId);

    const emptyGroupJar = createCookieJar();
    const emptyGroupLogin = await request("/api/auth/login-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: `empty.group.${unique}@scm.local`,
        password: "Admin123!",
      }),
    }, emptyGroupJar);
    assert.equal(emptyGroupLogin.status, 200, "new-group curator must log in");

    const emptyGroupState = await request("/api/state", {
      headers: { "X-Account-Id": emptyGroupAccountId },
    }, emptyGroupJar);
    assert.equal(emptyGroupState.status, 200, "new-group curator must receive scoped state");
    assert.equal(emptyGroupState.json.state.students.length, 0, "new group must start without students");
    assert.equal(emptyGroupState.json.state.entries.length, 0, "new group must start without journal entries");
    assert.equal(emptyGroupState.json.state.events.length, 0, "new group must start without events");
    assert.equal(emptyGroupState.json.state.materials.length, 0, "new group must start without materials");
    assert.ok(
      emptyGroupState.json.state.yearPlan.every((month) => !month.goals && !month.tasks && !month.result),
      "new group year plan must be empty",
    );

    const protectedDemoDelete = await request("/api/admin/accounts/acc-admin", {
      method: "DELETE",
      headers: {
        "X-Account-Id": "acc-admin",
      },
    }, demoAdminJar);
    assert.equal(protectedDemoDelete.status, 409, "demo admin must be protected from deletion");

    console.log("Smoke test passed.");
  } finally {
    for (const accountId of createdAccountIds) {
      try {
        await request(`/api/admin/accounts/${encodeURIComponent(accountId)}`, {
          method: "DELETE",
          headers: {
            "X-Account-Id": "acc-admin",
          },
        }, demoAdminJar);
      } catch {
        // Cleanup is best-effort.
      }
    }

    if (!server.killed) {
      server.kill();
    }

    if (stderr.trim()) {
      console.error(stderr.trim());
    }
  }
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exitCode = 1;
});
