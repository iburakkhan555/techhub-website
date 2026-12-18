/*
 * TechHub academic back end
 * Node.js built-in HTTP server + JSON file storage.
 * No npm packages are required.
 */
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const DATA_FILE = path.join(DATA_DIR, 'enquiries.json');
const PORT = Number(process.env.PORT) || 3000;
const MAX_BODY_BYTES = 16 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 8;
const requestCounts = new Map();
let writeQueue = Promise.resolve();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin'
  });
  res.end(body);
}

function cleanText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\u0000/g, '').slice(0, maxLength);
}

function checkRateLimit(req) {
  const ip = req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const current = requestCounts.get(ip);
  if (!current || now - current.startedAt >= RATE_WINDOW_MS) {
    requestCounts.set(ip, { startedAt: now, count: 1 });
    return true;
  }
  if (current.count >= RATE_LIMIT) return false;
  current.count += 1;
  return true;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    let tooLarge = false;
    req.on('data', chunk => {
      if (tooLarge) return;
      body += chunk.toString('utf8');
      if (Buffer.byteLength(body, 'utf8') > MAX_BODY_BYTES) {
        tooLarge = true;
        const error = new Error('Request body is too large.');
        error.statusCode = 413;
        reject(error);
        req.resume();
      }
    });
    req.on('end', () => {
      if (tooLarge) return;
      try {
        resolve(JSON.parse(body || '{}'));
      } catch {
        const error = new Error('Please send valid JSON data.');
        error.statusCode = 400;
        reject(error);
      }
    });
    req.on('error', reject);
  });
}

async function readSavedEnquiries() {
  try {
    const content = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

async function saveEnquiry(enquiry) {
  const operation = writeQueue.then(async () => {
    const enquiries = await readSavedEnquiries();
    enquiries.push(enquiry);
    const temporaryFile = `${DATA_FILE}.tmp`;
    await fs.writeFile(temporaryFile, JSON.stringify(enquiries, null, 2), 'utf8');
    await fs.rename(temporaryFile, DATA_FILE);
  });
  writeQueue = operation.catch(() => {});
  return operation;
}

function validateEnquiry(input) {
  const formType = cleanText(input.formType, 20).toLowerCase();
  const name = cleanText(input.name, 80);
  const email = cleanText(input.email, 254).toLowerCase();
  const subject = formType === 'quote'
    ? cleanText(input.type, 100)
    : cleanText(input.subject, 100);
  const message = formType === 'quote'
    ? cleanText(input.details, 3000)
    : cleanText(input.message, 3000);
  const budget = formType === 'quote' ? cleanText(input.budget, 80) : '';

  if (!['contact', 'quote'].includes(formType)) {
    return { error: 'The enquiry form type is not recognised.' };
  }
  if (name.length < 2) return { error: 'Please enter a name containing at least two characters.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (!subject) return { error: 'Please select an enquiry subject or product/service type.' };
  if (message.length < 10) return { error: 'Please enter at least 10 characters in your message.' };
  if (formType === 'quote' && input.consent !== true) {
    return { error: 'Please confirm the enquiry consent checkbox.' };
  }

  return {
    value: {
      id: crypto.randomUUID(),
      formType,
      name,
      email,
      subject,
      budget,
      message,
      submittedAt: new Date().toISOString()
    }
  };
}

async function serveStatic(req, res, pathname) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    sendJson(res, 400, { success: false, message: 'Invalid URL path.' });
    return;
  }

  if (decodedPath === '/') decodedPath = '/index.html';

  // Do not expose server-side files or stored customer enquiries.
  if (/^\/(?:data|node_modules|\.git)(?:\/|$)/i.test(decodedPath) ||
      /^\/(?:server\.js|view-enquiries\.js|package(?:-lock)?\.json|\.gitignore)$/i.test(decodedPath)) {
    sendJson(res, 404, { success: false, message: 'Not found.' });
    return;
  }

  const filePath = path.resolve(ROOT, `.${decodedPath}`);
  if (!filePath.startsWith(ROOT + path.sep)) {
    sendJson(res, 403, { success: false, message: 'Access denied.' });
    return;
  }

  const extension = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[extension];
  if (!contentType) {
    sendJson(res, 404, { success: false, message: 'File type not available.' });
    return;
  }

  try {
    const content = await fs.readFile(filePath);
    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': content.length,
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    });
    if (req.method === 'HEAD') res.end();
    else res.end(content);
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'EISDIR') {
      sendJson(res, 404, { success: false, message: 'Page or file not found.' });
    } else {
      console.error('Static file error:', error);
      sendJson(res, 500, { success: false, message: 'The server could not load this page.' });
    }
  }
}

async function handleRequest(req, res) {
  const requestUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = requestUrl.pathname;

  if (pathname === '/api/health' && (req.method === 'GET' || req.method === 'HEAD')) {
    sendJson(res, 200, { success: true, service: 'TechHub back end', status: 'running' });
    return;
  }

  if (pathname === '/api/enquiries') {
    if (req.method !== 'POST') {
      sendJson(res, 405, { success: false, message: 'Use POST to submit an enquiry.' });
      return;
    }
    if (!String(req.headers['content-type'] || '').includes('application/json')) {
      sendJson(res, 415, { success: false, message: 'The request must use application/json.' });
      return;
    }
    if (!checkRateLimit(req)) {
      sendJson(res, 429, { success: false, message: 'Too many submissions. Please wait a few minutes and try again.' });
      return;
    }

    try {
      const input = await readJsonBody(req);
      const result = validateEnquiry(input);
      if (result.error) {
        sendJson(res, 400, { success: false, message: result.error });
        return;
      }
      await saveEnquiry(result.value);
      sendJson(res, 201, {
        success: true,
        message: 'Thank you. Your enquiry has been saved successfully on the TechHub demo server.',
        reference: result.value.id
      });
    } catch (error) {
      sendJson(res, error.statusCode || 500, {
        success: false,
        message: error.statusCode ? error.message : 'The server could not save your enquiry. Please try again.'
      });
      if (!error.statusCode) console.error('Enquiry storage error:', error);
    }
    return;
  }

  if (pathname.startsWith('/api/')) {
    sendJson(res, 404, { success: false, message: 'API endpoint not found.' });
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    sendJson(res, 405, { success: false, message: 'Method not allowed.' });
    return;
  }
  await serveStatic(req, res, pathname);
}

async function start() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, '[]\n', 'utf8');
  }

  const server = http.createServer((req, res) => {
    handleRequest(req, res).catch(error => {
      console.error('Unexpected server error:', error);
      if (!res.headersSent) sendJson(res, 500, { success: false, message: 'Unexpected server error.' });
      else res.end();
    });
  });

  server.listen(PORT, '127.0.0.1', () => {
    console.log('');
    console.log('TechHub back end is running.');
    console.log(`Website: http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
    console.log('Keep this terminal open while testing. Press Ctrl+C to stop the server.');
    console.log('');
  });
}

start().catch(error => {
  console.error('Could not start TechHub:', error);
  process.exit(1);
});
