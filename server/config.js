const fs = require("node:fs");
const path = require("node:path");

const ROOT_DIR = path.resolve(__dirname, "..");

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return;
  }

  fs.readFileSync(filePath, "utf8")
    .split(/\r?\n/)
    .forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) {
        return;
      }

      const separatorIndex = trimmed.indexOf("=");
      if (separatorIndex === -1) {
        return;
      }

      const key = trimmed.slice(0, separatorIndex).trim();
      let value = trimmed.slice(separatorIndex + 1).trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      if (key && process.env[key] === undefined) {
        process.env[key] = value;
      }
    });
}

loadEnvFile(path.join(ROOT_DIR, ".env"));

const DATA_DIR = path.join(ROOT_DIR, "data");

module.exports = Object.freeze({
  host: process.env.SCM_HOST || "0.0.0.0",
  port: Number(process.env.SCM_PORT || 8080),
  rootDir: ROOT_DIR,
  dataDir: DATA_DIR,
  databasePath: path.join(DATA_DIR, "scm.sqlite"),
  prettyStatePath: path.join(DATA_DIR, "app_state.pretty.json"),
  materialUploadDir: path.join(ROOT_DIR, "materials", "uploads"),
  materialUploadUrlPrefix: "materials/uploads",
  materialUploadMaxFiles: 10,
  materialUploadMaxFileBytes: 25 * 1024 * 1024,
  ai: Object.freeze({
    geminiApiKey: process.env.GEMINI_API_KEY || "",
    geminiModel: process.env.GEMINI_MODEL || "gemini-2.0-flash",
    groqApiKey: process.env.GROQ_API_KEY || "",
    groqModel: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
    openAiApiKey: process.env.OPENAI_API_KEY || process.env.SCM_OPENAI_API_KEY || "",
    openAiModel: process.env.SCM_OPENAI_MODEL || process.env.OPENAI_MODEL || "gpt-4o-mini",
  }),
});
