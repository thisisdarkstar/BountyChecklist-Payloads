// Enriches manifest.json with structured metadata for the extension UI:
// kind, phase, CWE mappings, injection contexts, deprecation flag, and curated top payload indices.
// Usage: node scripts/enrich-manifest.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifestPath = path.join(root, 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const TOP_COUNT = 20;

const PHASES = [
  { id: 'recon', name: 'Recon & Surface Mapping', order: 1 },
  { id: 'auth', name: 'Authentication & Authorization', order: 2 },
  { id: 'injection', name: 'Input Injection', order: 3 },
  { id: 'client', name: 'Client-Side', order: 4 },
  { id: 'protocol', name: 'Protocol, HTTP & Caching', order: 5 },
  { id: 'infra', name: 'Infrastructure, Cloud & Platforms', order: 6 }
];

const KINDS = {
  payloads: 'Test payloads',
  wordlist: 'Fuzzing wordlist',
  endpoints: 'Endpoints & paths',
  dorks: 'Search dorks'
};

// Per-category metadata. Keep keys in sync with manifest files.
const META = {
  '403-bypass': {
    kind: 'wordlist',
    phase: 'auth',
    description: 'Path normalization, header spoofing, and method override payloads for bypassing 401/403 restrictions',
    cwe: ['CWE-284', 'CWE-863'],
    contexts: ['path', 'url', 'header']
  },
  'bug-bounty-dorks': {
    kind: 'dorks',
    phase: 'recon',
    cwe: [],
    contexts: ['search']
  },
  'cloud-metadata': {
    kind: 'endpoints',
    phase: 'infra',
    cwe: ['CWE-918'],
    contexts: ['url']
  },
  'command-injection': {
    kind: 'payloads',
    phase: 'injection',
    cwe: ['CWE-78'],
    contexts: ['command', 'body', 'query', 'header']
  },
  'cors': {
    kind: 'payloads',
    phase: 'client',
    cwe: ['CWE-942'],
    contexts: ['header']
  },
  'crlf-injection': {
    kind: 'payloads',
    phase: 'protocol',
    cwe: ['CWE-93', 'CWE-113'],
    contexts: ['header', 'url', 'body']
  },
  'csrf': {
    kind: 'payloads',
    phase: 'auth',
    cwe: ['CWE-352'],
    contexts: ['html', 'form', 'body']
  },
  'deserialization': {
    kind: 'payloads',
    phase: 'injection',
    cwe: ['CWE-502'],
    contexts: ['body', 'cookie', 'serialized']
  },
  'file-upload': {
    kind: 'payloads',
    phase: 'injection',
    cwe: ['CWE-434'],
    contexts: ['filename', 'body']
  },
  'graphql': {
    kind: 'payloads',
    phase: 'injection',
    cwe: ['CWE-200', 'CWE-943'],
    contexts: ['json', 'graphql', 'body']
  },
  'host-header-injection': {
    kind: 'payloads',
    phase: 'protocol',
    cwe: ['CWE-644'],
    contexts: ['header', 'host']
  },
  'html-injection': {
    kind: 'payloads',
    phase: 'client',
    cwe: ['CWE-79'],
    contexts: ['html', 'body', 'url']
  },
  'http-request-smuggling': {
    kind: 'payloads',
    phase: 'protocol',
    cwe: ['CWE-444'],
    contexts: ['header', 'body']
  },
  'idor': {
    kind: 'payloads',
    phase: 'auth',
    cwe: ['CWE-639'],
    contexts: ['url', 'query', 'path', 'json']
  },
  'jwt': {
    kind: 'payloads',
    phase: 'auth',
    cwe: ['CWE-347'],
    contexts: ['header', 'cookie', 'json']
  },
  'ldap-injection': {
    kind: 'payloads',
    phase: 'injection',
    cwe: ['CWE-90'],
    contexts: ['query', 'json', 'body']
  },
  'lfi': {
    kind: 'payloads',
    phase: 'injection',
    cwe: ['CWE-98', 'CWE-22'],
    contexts: ['path', 'query', 'url']
  },
  'nosql-injection': {
    kind: 'payloads',
    phase: 'injection',
    cwe: ['CWE-943'],
    contexts: ['json', 'body', 'query']
  },
  'oauth': {
    kind: 'payloads',
    phase: 'auth',
    cwe: ['CWE-287', 'CWE-601'],
    contexts: ['url', 'query', 'redirect']
  },
  'open-redirect': {
    kind: 'payloads',
    phase: 'client',
    cwe: ['CWE-601'],
    contexts: ['url', 'query', 'path']
  },
  'parameters': {
    kind: 'wordlist',
    phase: 'recon',
    cwe: [],
    contexts: ['query', 'json', 'body']
  },
  'path-traversal': {
    kind: 'wordlist',
    phase: 'injection',
    cwe: ['CWE-22'],
    contexts: ['path', 'url', 'filename']
  },
  'prototype-pollution': {
    kind: 'payloads',
    phase: 'client',
    cwe: ['CWE-1321'],
    contexts: ['json', 'query', 'body']
  },
  'rce': {
    kind: 'payloads',
    phase: 'injection',
    cwe: ['CWE-78', 'CWE-94'],
    contexts: ['command', 'body', 'query', 'header']
  },
  'sensitive-endpoints': {
    kind: 'endpoints',
    phase: 'recon',
    cwe: ['CWE-200'],
    contexts: ['path', 'url']
  },
  'sql-injection': {
    kind: 'payloads',
    phase: 'injection',
    cwe: ['CWE-89'],
    contexts: ['sql', 'query', 'body', 'json', 'cookie', 'header']
  },
  'ssrf': {
    kind: 'payloads',
    phase: 'infra',
    cwe: ['CWE-918'],
    contexts: ['url', 'body', 'json', 'header']
  },
  'ssti': {
    kind: 'payloads',
    phase: 'injection',
    cwe: ['CWE-1336', 'CWE-94'],
    contexts: ['template', 'body', 'query']
  },
  'subdomain-takeover': {
    kind: 'wordlist',
    phase: 'infra',
    cwe: ['CWE-350'],
    contexts: ['host', 'dns']
  },
  'web-cache-poisoning': {
    kind: 'payloads',
    phase: 'protocol',
    cwe: ['CWE-349'],
    contexts: ['header', 'url', 'cookie']
  },
  'wordpress': {
    kind: 'endpoints',
    phase: 'infra',
    cwe: ['CWE-200'],
    contexts: ['path', 'url', 'body']
  },
  'xpath-injection': {
    kind: 'payloads',
    phase: 'injection',
    cwe: ['CWE-643'],
    contexts: ['xml', 'query', 'body']
  },
  'xss': {
    kind: 'payloads',
    phase: 'client',
    cwe: ['CWE-79'],
    contexts: ['html', 'attr', 'js', 'url']
  },
  'xxe': {
    kind: 'payloads',
    phase: 'injection',
    cwe: ['CWE-611'],
    contexts: ['xml', 'body']
  }
};

function isUsablePayload(value) {
  if (value === null || value === undefined) return false;
  const text = String(value);
  if (!text.trim()) return false;
  if (text.length > 500) return false;
  if (/^here is a full list/i.test(text.trim())) return false;
  return true;
}

function pickTopIndices(category, payloads) {
  const picked = [];
  for (let i = 0; i < payloads.length && picked.length < TOP_COUNT; i++) {
    if (isUsablePayload(payloads[i])) picked.push(i);
  }
  if (!picked.length) {
    for (let i = 0; i < payloads.length && picked.length < TOP_COUNT; i++) picked.push(i);
  }
  return picked;
}

const missing = [];
for (const entry of manifest.files) {
  const meta = META[entry.category];
  if (!meta) {
    missing.push(entry.category);
    continue;
  }
  const payloadPath = path.join(root, 'payloads', entry.file);
  const payloadDoc = JSON.parse(fs.readFileSync(payloadPath, 'utf8'));
  const payloads = Array.isArray(payloadDoc) ? payloadDoc : (payloadDoc.payloads || []);

  if (meta.description && !entry.description) entry.description = meta.description;
  entry.kind = meta.kind;
  entry.phase = meta.phase;
  entry.cwe = meta.cwe;
  entry.contexts = meta.contexts;
  entry.deprecated = false;
  entry.top = pickTopIndices(entry.category, payloads);
}

if (missing.length) {
  console.error('No metadata mapping for categories:', missing.join(', '));
  process.exit(1);
}

const extraMeta = Object.keys(META).filter(id => !manifest.files.some(f => f.category === id));
if (extraMeta.length) {
  console.error('Metadata mapping has unknown categories:', extraMeta.join(', '));
  process.exit(1);
}

manifest.version = '2.1.0';
manifest.updated = '2026-12-23';
manifest.schemaVersion = '1.1';
manifest.phases = PHASES;
manifest.kinds = KINDS;

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
console.log(`Enriched ${manifest.files.length} categories in manifest.json (v${manifest.version})`);
for (const entry of manifest.files) {
  console.log(`${entry.category.padEnd(26)} ${entry.kind.padEnd(10)} ${entry.phase.padEnd(10)} cwe=${entry.cwe.join(',') || '-'} top=${entry.top.length}/${entry.count}`);
}
