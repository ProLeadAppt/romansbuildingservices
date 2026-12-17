#!/usr/bin/env node
/**
 * Post-deploy IndexNow submission for romansbuildingservices.com.
 *
 * Waits for the Netlify deploy, checks the public key file, reads every
 * canonical URL from the live sitemap index, and POSTs them to IndexNow.
 * No secrets and no dependencies. A transient IndexNow API error is logged
 * and does not fail the process. A missing or wrong key file does.
 *
 * Usage:
 *   node scripts/indexnow-submit.mjs
 *   node scripts/indexnow-submit.mjs --wait-ms=0 --poll-ms=0
 */

import { pathToFileURL } from 'node:url';

export const HOST = 'romansbuildingservices.com';
export const ORIGIN = `https://${HOST}`;
export const KEY = 'cde4177c881e16573e218a87cd394262';
export const KEY_URL = `${ORIGIN}/${KEY}.txt`;
export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const SITEMAP_CANDIDATES = [`${ORIGIN}/sitemap.xml`, `${ORIGIN}/sitemap-index.xml`];
const BATCH_SIZE = 10000;

function flag(name, fallback) {
  const prefix = `--${name}=`;
  const arg = process.argv.find((item) => item.startsWith(prefix));
  const raw = arg ? arg.slice(prefix.length) : process.env[`INDEXNOW_${name.replaceAll('-', '_').toUpperCase()}`];
  if (raw == null || raw === '') return fallback;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`Invalid ${prefix} value: ${raw}`);
  }
  return value;
}

export function decodeXml(value) {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&apos;', "'");
}

export function isSitemapIndex(xml) {
  return /<sitemapindex[\s>]/.test(xml);
}

export function isCanonicalUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === HOST && url.username === '' && url.password === '';
  } catch {
    return false;
  }
}

/** Page or child-sitemap URLs from <loc>, never image:loc or other namespaced locs. */
export function canonicalLocs(xml) {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)]
    .map((match) => decodeXml(match[1]))
    .filter(isCanonicalUrl);
}

export function keyBodyMatches(body) {
  const normalized = body.replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
  return normalized === KEY || normalized === `${KEY}\n`;
}

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function fetchHost(url) {
  if (!isCanonicalUrl(url)) {
    throw new Error(`Refusing non-canonical URL ${url}`);
  }
  const response = await fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(30_000),
    headers: { 'user-agent': 'RomansBuildingServices-IndexNow/1.0' },
  });
  if (!isCanonicalUrl(response.url)) {
    throw new Error(`Refusing off-host response for ${url} -> ${response.url}`);
  }
  return response;
}

async function resolveSitemapIndex() {
  let declared = [];
  try {
    const robots = await fetchHost(`${ORIGIN}/robots.txt`);
    if (robots.status === 200) {
      const text = await robots.text();
      declared = [...text.matchAll(/^Sitemap:\s*(\S+)\s*$/gim)].map((match) => match[1]);
    }
  } catch (error) {
    console.warn(`robots.txt lookup failed (${error.message}); trying known sitemap URLs`);
  }

  const candidates = [
    ...declared.filter((url) => /\/sitemap(?:-index)?\.xml$/i.test(url)),
    ...SITEMAP_CANDIDATES,
  ];
  const tried = new Set();
  for (const url of candidates) {
    if (!isCanonicalUrl(url) || tried.has(url)) continue;
    tried.add(url);
    const response = await fetchHost(url);
    if (response.status !== 200) {
      console.log(`sitemap candidate ${url} -> HTTP ${response.status}`);
      continue;
    }
    const xml = await response.text();
    if (isSitemapIndex(xml)) {
      console.log(`using sitemap index ${url}`);
      return url;
    }
    console.log(`sitemap candidate ${url} is not a sitemap index`);
  }
  throw new Error('No live sitemap index at /sitemap.xml or /sitemap-index.xml');
}

export async function collectCanonicalUrls(indexUrl, fetchXml = defaultFetchXml) {
  const seenDocs = new Set();
  const pages = new Set();

  async function visit(url) {
    if (seenDocs.has(url)) return;
    seenDocs.add(url);
    const xml = await fetchXml(url);
    const locs = canonicalLocs(xml);
    if (isSitemapIndex(xml)) {
      for (const loc of locs) await visit(loc);
      return;
    }
    for (const loc of locs) pages.add(loc);
  }

  await visit(indexUrl);
  return [...pages];
}

async function defaultFetchXml(url) {
  const response = await fetchHost(url);
  if (response.status !== 200) {
    throw new Error(`Sitemap ${url} returned HTTP ${response.status}`);
  }
  const type = response.headers.get('content-type') || '';
  if (!/\/(?:xml|text)/i.test(type) && !type.includes('xml')) {
    throw new Error(`Sitemap ${url} returned unexpected content-type ${type || '(missing)'}`);
  }
  return response.text();
}

async function verifyKey() {
  const response = await fetchHost(KEY_URL);
  const type = response.headers.get('content-type') || '';
  const body = await response.text();
  const ready = response.status === 200 && type.toLowerCase().includes('text/plain') && keyBodyMatches(body);
  return { ready, status: response.status, type, bytes: body.length };
}

async function waitForKey(waitMs, pollMs) {
  if (waitMs > 0) {
    console.log(`waiting ${waitMs}ms for the Netlify deploy`);
    await sleep(waitMs);
  }
  const deadline = Date.now() + pollMs;
  for (;;) {
    let check;
    try {
      check = await verifyKey();
    } catch (error) {
      check = { ready: false, status: 0, type: '', bytes: 0, error: error.message };
    }
    if (check.ready) {
      console.log(`key file ${KEY_URL} -> HTTP 200 text/plain`);
      return;
    }
    const detail = check.error
      ? check.error
      : `HTTP ${check.status} content-type=${check.type || '(missing)'} bytes=${check.bytes}`;
    if (check.status === 200) {
      throw new Error(`Key file is live but does not match the expected text/plain key (${detail})`);
    }
    if (Date.now() >= deadline) {
      throw new Error(`Key file was not ready (${detail})`);
    }
    console.log(`key file not ready (${detail}); retrying in 15s`);
    await sleep(15_000);
  }
}

async function submitUrls(urls) {
  const statuses = [];
  for (let index = 0; index < urls.length; index += BATCH_SIZE) {
    const urlList = urls.slice(index, index + BATCH_SIZE);
    const payload = {
      host: HOST,
      key: KEY,
      keyLocation: KEY_URL,
      urlList,
    };
    try {
      const response = await fetch(INDEXNOW_ENDPOINT, {
        method: 'POST',
        redirect: 'manual',
        signal: AbortSignal.timeout(60_000),
        headers: { 'content-type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      });
      const body = (await response.text()).slice(0, 300);
      statuses.push(response.status);
      console.log(`IndexNow HTTP ${response.status} for ${urlList.length} URLs${body ? `: ${body}` : ''}`);
    } catch (error) {
      statuses.push(0);
      console.warn(`IndexNow request failed (non-fatal) for ${urlList.length} URLs: ${error.message}`);
    }
  }
  return statuses;
}

export async function main() {
  const waitMs = flag('wait-ms', 90_000);
  const pollMs = flag('poll-ms', 12 * 60 * 1000);
  await waitForKey(waitMs, pollMs);
  const indexUrl = await resolveSitemapIndex();
  const urls = await collectCanonicalUrls(indexUrl);
  if (urls.length === 0) {
    throw new Error(`Sitemap index ${indexUrl} contained no canonical URLs`);
  }
  console.log(`submitting ${urls.length} canonical URLs from ${indexUrl}`);
  const statuses = await submitUrls(urls);
  const accepted = statuses.some((status) => status === 200 || status === 202);
  if (!accepted) {
    console.warn(`IndexNow did not accept the submission (non-fatal): ${statuses.join(',') || 'no response'}`);
  }
  console.log(`INDEXNOW_HTTP_STATUS ${statuses.join(',')}`);
  return 0;
}

const invokedDirectly = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (invokedDirectly) {
  main()
    .then((code) => {
      process.exit(code);
    })
    .catch((error) => {
      console.error(error.message);
      process.exit(1);
    });
}
