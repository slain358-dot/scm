const fs = require("node:fs");
const path = require("node:path");

const CONTENT_TYPES = Object.freeze({
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".csv": "text/csv; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".xls": "application/vnd.ms-excel",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".zip": "application/zip",
});

async function readRequestBuffer(request) {
  const chunks = [];
  for await (const chunk of request) {
    chunks.push(chunk);
  }
  return chunks.length ? Buffer.concat(chunks) : Buffer.alloc(0);
}

async function readJsonBody(request) {
  const rawBuffer = await readRequestBuffer(request);
  if (!rawBuffer.length) {
    return {};
  }
  const raw = rawBuffer.toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

function parseMultipartHeaders(headerText = "") {
  const headers = {};
  headerText.split("\r\n").forEach((line) => {
    const separatorIndex = line.indexOf(":");
    if (separatorIndex === -1) {
      return;
    }
    const key = line.slice(0, separatorIndex).trim().toLowerCase();
    const value = line.slice(separatorIndex + 1).trim();
    if (key) {
      headers[key] = value;
    }
  });
  return headers;
}

function parseContentDisposition(value = "") {
  const result = {};
  value.split(";").map((part) => part.trim()).forEach((part, index) => {
    if (index === 0 && part) {
      result.type = part.toLowerCase();
      return;
    }
    const separatorIndex = part.indexOf("=");
    if (separatorIndex === -1) {
      return;
    }
    const key = part.slice(0, separatorIndex).trim().toLowerCase();
    let fieldValue = part.slice(separatorIndex + 1).trim();
    if (fieldValue.startsWith('"') && fieldValue.endsWith('"')) {
      fieldValue = fieldValue.slice(1, -1).replace(/\\"/g, '"');
    }
    result[key] = fieldValue;
  });
  return result;
}

function parseMultipartFormData(buffer, contentType) {
  const boundaryMatch = contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/i);
  const boundary = boundaryMatch?.[1] || boundaryMatch?.[2];
  if (!boundary) {
    throw new Error("Multipart boundary is missing.");
  }

  const raw = buffer.toString("binary");
  const parts = raw.split(`--${boundary}`).slice(1, -1);
  const body = { files: [] };

  parts.forEach((rawPart) => {
    let part = rawPart;
    if (part.startsWith("\r\n")) {
      part = part.slice(2);
    }
    if (part.endsWith("\r\n")) {
      part = part.slice(0, -2);
    }

    const separatorIndex = part.indexOf("\r\n\r\n");
    if (separatorIndex === -1) {
      return;
    }

    const headerText = Buffer.from(part.slice(0, separatorIndex), "binary").toString("utf8");
    const bodyBinary = part.slice(separatorIndex + 4);
    const headers = parseMultipartHeaders(headerText);
    const disposition = parseContentDisposition(headers["content-disposition"] || "");
    if (!disposition.name) {
      return;
    }

    const partBuffer = Buffer.from(bodyBinary, "binary");
    if (typeof disposition.filename === "string") {
      body.files.push({
        name: disposition.filename || `file-${body.files.length + 1}`,
        type: headers["content-type"] || "application/octet-stream",
        buffer: partBuffer,
      });
      return;
    }
    body[disposition.name] = partBuffer.toString("utf8");
  });

  return body;
}

function createHttpUtils(rootDir) {
  async function readMaterialUploadBody(request) {
    const contentType = String(request.headers["content-type"] || "");
    if (contentType.toLowerCase().startsWith("multipart/form-data")) {
      return parseMultipartFormData(await readRequestBuffer(request), contentType);
    }
    return readJsonBody(request);
  }

  function respondText(response, statusCode, payload, contentType = "text/plain; charset=utf-8") {
    response.writeHead(statusCode, {
      "Content-Type": contentType,
      "Cache-Control": "no-store",
    });
    response.end(payload);
  }

  function respondJson(response, statusCode, payload) {
    response.writeHead(statusCode, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    });
    response.end(JSON.stringify(payload));
  }

  function serveStaticFile(response, pathname) {
    const relativePath = pathname === "/" ? "/index.html" : pathname;
    const safePath = path.normalize(relativePath).replace(/^(\.\.(\/|\\|$))+/, "");
    const absolutePath = path.join(rootDir, safePath);

    if (!absolutePath.startsWith(rootDir)) {
      respondText(response, 403, "Forbidden");
      return;
    }
    if (!fs.existsSync(absolutePath) || fs.statSync(absolutePath).isDirectory()) {
      respondText(response, 404, "Not found");
      return;
    }

    response.writeHead(200, {
      "Content-Type": CONTENT_TYPES[path.extname(absolutePath).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    fs.createReadStream(absolutePath).pipe(response);
  }

  function applyCors(response) {
    response.setHeader("Access-Control-Allow-Origin", "*");
    response.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
    response.setHeader("Access-Control-Allow-Headers", "Content-Type, X-Account-Id");
  }

  return {
    applyCors,
    readJsonBody,
    readMaterialUploadBody,
    readRequestBuffer,
    respondJson,
    respondText,
    serveStaticFile,
  };
}

module.exports = { createHttpUtils };
