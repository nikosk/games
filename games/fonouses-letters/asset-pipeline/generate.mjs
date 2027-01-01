#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const resultsDir = path.join(root, 'results');
const resultsPath = path.join(resultsDir, 'results.json');
const config = JSON.parse(await readFile(path.join(root, 'config.json'), 'utf8'));
const apiKey = process.env.OPENROUTER_API_KEY;
const force = process.argv.includes('--force');
const onlyIndex = process.argv.indexOf('--only');
const only = onlyIndex === -1 ? null : process.argv[onlyIndex + 1]?.split(',').filter(Boolean);

if (!apiKey) throw new Error('Set OPENROUTER_API_KEY before running this asset pipeline.');
if (onlyIndex !== -1 && !only?.length) throw new Error('Use --only with a comma-separated list of asset IDs.');
const unknownIds = only?.filter((id) => !config.assets.some((asset) => asset.id === id)) ?? [];
if (unknownIds.length) throw new Error(`Unknown asset IDs: ${unknownIds.join(', ')}`);
const selectedAssets = only ? config.assets.filter((asset) => only.includes(asset.id)) : config.assets;

let state = existsSync(resultsPath)
  ? JSON.parse(await readFile(resultsPath, 'utf8'))
  : { totalCostUsd: 0, results: [] };
state.totalCostUsd ??= 0;
state.results ??= [];
state.costCapUsd = config.costCapUsd;

function extensionFor(mediaType) {
  return {
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/webp': 'webp',
  }[mediaType] ?? 'bin';
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function resultFor(id) {
  return state.results.find((item) => item.asset === id);
}

function fullPrompt(asset) {
  return `${asset.prompt}\n\nStyle: ${config.style}\n\nConstraints: ${asset.constraints}`;
}

async function buildRequest(asset) {
  const request = {
    model: config.model.slug,
    prompt: fullPrompt(asset),
    aspect_ratio: asset.aspectRatio,
    ...config.model.settings,
    background: asset.kind === 'background' ? 'opaque' : 'transparent',
    response_format: 'b64_json',
  };
  if (asset.reference) {
    const reference = resultFor(asset.reference);
    if (!reference) throw new Error(`Generate ${asset.reference} before ${asset.id}.`);
    const referenceBytes = await readFile(path.join(resultsDir, reference.file));
    request.input_references = [{
      type: 'image_url',
      image_url: {
        url: `data:${reference.mediaType};base64,${referenceBytes.toString('base64')}`,
      },
    }];
  }
  return request;
}

function sanitizedRequest(request) {
  const sanitized = { ...request };
  if (request.input_references) {
    sanitized.input_references = request.input_references.map((_, index) => ({
      type: 'image_url',
      image_url: { url: `<reference ${index + 1}>` },
    }));
  }
  return sanitized;
}

async function saveReport() {
  const rows = config.assets.map((asset) => {
    const result = resultFor(asset.id);
    const card = result
      ? `<article class="card ${asset.kind}"><h3>${escapeHtml(asset.id)}</h3><a href="${escapeHtml(result.file)}"><img src="${escapeHtml(result.file)}" alt="${escapeHtml(asset.id)}" loading="lazy"></a><p>${escapeHtml(result.mediaType)} · ${result.bytes} bytes · $${Number(result.costUsd ?? 0).toFixed(6)}</p></article>`
      : `<article class="card missing"><h3>${escapeHtml(asset.id)}</h3><p>Not generated</p></article>`;
    return `<section><h2>${escapeHtml(asset.id)}</h2><details><summary>Prompt and settings</summary><pre>${escapeHtml(fullPrompt(asset))}</pre></details><div class="grid">${card}</div></section>`;
  }).join('\n');
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Gramatoulia Nano Banana asset review</title>
  <style>
    body { max-width: 1200px; margin: auto; padding: 24px; color: #29465b; background: #f2e8d5; font: 16px/1.45 system-ui, sans-serif; }
    section { margin-bottom: 34px; }
    h2 { text-transform: capitalize; }
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .card { min-width: 0; padding: 12px; border-radius: 16px; background: #fff8e7; }
    .card img { display: block; width: 100%; height: auto; aspect-ratio: 1/1; object-fit: contain; background-color: white; background-image: linear-gradient(45deg, #ddd 25%, transparent 25%), linear-gradient(-45deg, #ddd 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ddd 75%), linear-gradient(-45deg, transparent 75%, #ddd 75%); background-size: 24px 24px; background-position: 0 0, 0 12px, 12px -12px, -12px 0; }
    .card.background img { aspect-ratio: 16/9; background-image: none; }
    .card p { margin-bottom: 0; font-size: .85rem; overflow-wrap: anywhere; }
    .missing { opacity: .6; }
    pre { white-space: pre-wrap; overflow-wrap: anywhere; }
    @media (max-width: 700px) { .grid { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <h1>Gramatoulia · Nano Banana asset review</h1>
  <p>Model: <strong>${escapeHtml(config.model.slug)}</strong> · Total recorded cost: <strong>$${state.totalCostUsd.toFixed(6)}</strong> / $${config.costCapUsd.toFixed(2)} cap.</p>
  <p>Original local review images; attack poses use their corresponding idle image as a reference. No publishing is performed by this report.</p>
  ${rows}
</body>
</html>
`;
  await mkdir(resultsDir, { recursive: true });
  await writeFile(path.join(resultsDir, 'index.html'), html);
}

async function generate(asset) {
  const request = await buildRequest(asset);
  const requestHash = createHash('sha256').update(JSON.stringify(request)).digest('hex');
  const existing = resultFor(asset.id);
  if (!force && existing) {
    const fileExists = existing.file && existsSync(path.join(resultsDir, existing.file));
    if (existing.requestHash === requestHash && fileExists) {
      console.log(`skip ${asset.id} (already saved)`);
      return;
    }
    throw new Error(`Saved result for ${asset.id} differs or is missing. Use --force to replace it and spend again.`);
  }
  if (state.totalCostUsd >= config.costCapUsd) {
    throw new Error(`Cost cap of $${config.costCapUsd} reached before ${asset.id}.`);
  }

  console.log(`generate ${asset.id}${asset.reference ? ` (reference: ${asset.reference})` : ''}`);
  const response = await fetch('https://openrouter.ai/api/v1/images', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(120_000),
  });
  const responseText = await response.text();
  let payload;
  try {
    payload = JSON.parse(responseText);
  } catch {
    throw new Error(`Non-JSON response for ${asset.id}: ${response.status} ${responseText.slice(0, 500)}`);
  }
  if (!response.ok) {
    throw new Error(`OpenRouter ${response.status} for ${asset.id}: ${responseText.slice(0, 1200)}`);
  }

  const image = payload.data?.[0];
  if (!image) throw new Error(`No image returned for ${asset.id}.`);
  let bytes;
  let source;
  if (image.b64_json) {
    bytes = Buffer.from(image.b64_json, 'base64');
    source = 'b64_json';
  } else if (image.url) {
    const imageResponse = await fetch(image.url, { signal: AbortSignal.timeout(60_000) });
    if (!imageResponse.ok) throw new Error(`Image download failed for ${asset.id}: ${imageResponse.status}`);
    bytes = Buffer.from(await imageResponse.arrayBuffer());
    source = 'url';
  } else {
    throw new Error(`No image bytes or URL returned for ${asset.id}.`);
  }

  const mediaType = image.media_type ?? 'application/octet-stream';
  const file = `images/${asset.id}.${extensionFor(mediaType)}`;
  const destination = path.join(resultsDir, file);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, bytes);

  const cost = payload.usage?.cost;
  const entry = {
    asset: asset.id,
    kind: asset.kind,
    model: config.model.id,
    modelSlug: config.model.slug,
    reference: asset.reference ?? null,
    request: sanitizedRequest(request),
    requestHash,
    file,
    mediaType,
    bytes: bytes.length,
    source,
    costUsd: typeof cost === 'number' ? cost : null,
    usage: payload.usage ?? null,
    returnedImages: Array.isArray(payload.data) ? payload.data.length : null,
    createdAt: new Date().toISOString(),
  };
  state.results = state.results.filter((item) => item.asset !== asset.id);
  state.results.push(entry);
  state.totalCostUsd = state.results.reduce((total, item) => total + (item.costUsd ?? 0), 0);
  state.updatedAt = new Date().toISOString();
  await mkdir(resultsDir, { recursive: true });
  await writeFile(resultsPath, `${JSON.stringify(state, null, 2)}\n`);
  console.log(`saved ${file} · $${typeof cost === 'number' ? cost.toFixed(6) : 'unknown'}`);

  if (typeof cost !== 'number') throw new Error('usage.cost was missing; stopping before any further spending.');
  if (state.totalCostUsd > config.costCapUsd) {
    throw new Error(`Cost cap exceeded: $${state.totalCostUsd.toFixed(6)} > $${config.costCapUsd}.`);
  }
}

try {
  for (const asset of selectedAssets) await generate(asset);
} finally {
  await saveReport();
}

console.log(`done · total recorded cost $${state.totalCostUsd.toFixed(6)}`);
console.log(`open ${path.join(resultsDir, 'index.html')}`);
