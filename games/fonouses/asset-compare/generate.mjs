#!/usr/bin/env node
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const resultsDir = path.join(root, 'results');
const resultsPath = path.join(resultsDir, 'results.json');
const config = JSON.parse(await readFile(path.join(root, 'config.json'), 'utf8'));
const force = process.argv.includes('--force');
const apiKey = process.env.OPENROUTER_API_KEY;

if (!apiKey) {
  throw new Error('Set OPENROUTER_API_KEY before running this comparison.');
}

let state = existsSync(resultsPath)
  ? JSON.parse(await readFile(resultsPath, 'utf8'))
  : { totalCostUsd: 0, results: [] };
state.costCapUsd = config.costCapUsd;
state.results ??= [];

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

async function saveReport() {
  const rows = config.assets.map((asset) => {
    const cards = config.models.map((model) => {
      const result = state.results.find((item) => item.asset === asset.id && item.model === model.id);
      if (!result) {
        return `<article class="card missing"><h3>${escapeHtml(model.id)}</h3><p>Not generated</p></article>`;
      }
      const cost = result.costUsd == null ? 'cost unavailable' : `$${result.costUsd.toFixed(4)}`;
      return `<article class="card ${asset.kind}">
        <h3>${escapeHtml(model.id)}</h3>
        <a href="${escapeHtml(result.file)}"><img src="${escapeHtml(result.file)}" alt="${escapeHtml(`${asset.id} by ${model.id}`)}" loading="lazy"></a>
        <p>${escapeHtml(result.mediaType)} · ${result.bytes} bytes · ${escapeHtml(cost)}</p>
      </article>`;
    }).join('\n');
    return `<section>
      <h2>${escapeHtml(asset.id)}</h2>
      <details><summary>Prompt and settings</summary><pre>${escapeHtml(asset.prompt)}</pre></details>
      <div class="grid">${cards}</div>
    </section>`;
  }).join('\n');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Fonouses asset comparison</title>
  <style>
    body { max-width: 1500px; margin: auto; padding: 24px; color: #29465b; background: #f2e8d5; font: 16px/1.45 system-ui, sans-serif; }
    section { margin-bottom: 40px; }
    h2 { text-transform: capitalize; }
    .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
    .card { min-width: 0; padding: 12px; border-radius: 16px; background: #fff8e7; }
    .card h3 { margin: 0 0 10px; font-size: 1rem; }
    .card img { display: block; width: 100%; height: 300px; object-fit: contain; background-color: white; background-image: linear-gradient(45deg, #ddd 25%, transparent 25%), linear-gradient(-45deg, #ddd 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ddd 75%), linear-gradient(-45deg, transparent 75%, #ddd 75%); background-size: 24px 24px; background-position: 0 0, 0 12px, 12px -12px, -12px 0; }
    .card.arena img { height: auto; aspect-ratio: 16/9; background-image: none; }
    .card p { margin-bottom: 0; font-size: .85rem; overflow-wrap: anywhere; }
    .missing { opacity: .6; }
    pre { white-space: pre-wrap; overflow-wrap: anywhere; }
    @media (max-width: 800px) { .grid { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <h1>Fonouses asset comparison</h1>
  <p>Total recorded cost: <strong>$${(state.totalCostUsd ?? 0).toFixed(4)}</strong> / $${config.costCapUsd.toFixed(2)} cap.</p>
  <p><a href="results.json">Raw results</a> · <a href="../config.json">Prompts and model settings</a></p>
  ${rows}
</body>
</html>
`;
  await mkdir(resultsDir, { recursive: true });
  await writeFile(path.join(resultsDir, 'index.html'), html);
}

async function generate(model, asset) {
  const settings = asset.kind === 'arena' ? model.arenaSettings : model.characterSettings;
  const request = {
    model: model.slug,
    prompt: asset.prompt,
    aspect_ratio: asset.aspectRatio,
    ...model.settings,
    ...settings,
    response_format: 'b64_json',
  };
  const existing = state.results.find((item) => item.asset === asset.id && item.model === model.id);
  if (!force && existing) {
    const sameRequest = JSON.stringify(existing.request) === JSON.stringify(request);
    const fileExists = existing.file && existsSync(path.join(resultsDir, existing.file));
    if (sameRequest && fileExists) {
      console.log(`skip ${asset.id} / ${model.id} (already saved)`);
      return;
    }
    throw new Error(`Saved result for ${asset.id} / ${model.id} differs or is missing. Use --force to replace it and spend again.`);
  }
  if ((state.totalCostUsd ?? 0) >= config.costCapUsd) {
    throw new Error(`Cost cap of $${config.costCapUsd} reached before ${asset.id} / ${model.id}.`);
  }

  console.log(`generate ${asset.id} / ${model.id}`);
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
    throw new Error(`Non-JSON response for ${asset.id} / ${model.id}: ${response.status} ${responseText.slice(0, 500)}`);
  }
  if (!response.ok) {
    throw new Error(`OpenRouter ${response.status} for ${asset.id} / ${model.id}: ${responseText.slice(0, 1200)}`);
  }

  const image = payload.data?.[0];
  if (!image) throw new Error(`No image returned for ${asset.id} / ${model.id}.`);
  let bytes;
  let source;
  if (image.b64_json) {
    bytes = Buffer.from(image.b64_json, 'base64');
    source = 'b64_json';
  } else if (image.url) {
    const imageResponse = await fetch(image.url, { signal: AbortSignal.timeout(60_000) });
    if (!imageResponse.ok) throw new Error(`Image download failed for ${asset.id} / ${model.id}: ${imageResponse.status}`);
    bytes = Buffer.from(await imageResponse.arrayBuffer());
    source = 'url';
  } else {
    throw new Error(`No image bytes or URL returned for ${asset.id} / ${model.id}.`);
  }

  const mediaType = image.media_type ?? 'application/octet-stream';
  const file = `images/${model.id}/${asset.id}.${extensionFor(mediaType)}`;
  const destination = path.join(resultsDir, file);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, bytes);

  const cost = payload.usage?.cost;
  const entry = {
    asset: asset.id,
    model: model.id,
    modelSlug: model.slug,
    kind: asset.kind,
    request,
    file,
    mediaType,
    bytes: bytes.length,
    source,
    costUsd: typeof cost === 'number' ? cost : null,
    usage: payload.usage ?? null,
    returnedImages: Array.isArray(payload.data) ? payload.data.length : null,
    createdAt: new Date().toISOString(),
  };
  state.results = state.results.filter((item) => !(item.asset === asset.id && item.model === model.id));
  state.results.push(entry);
  state.totalCostUsd = state.results.reduce((total, item) => total + (item.costUsd ?? 0), 0);
  state.updatedAt = new Date().toISOString();
  await mkdir(resultsDir, { recursive: true });
  await writeFile(resultsPath, `${JSON.stringify(state, null, 2)}\n`);
  console.log(`saved ${file} · $${typeof cost === 'number' ? cost.toFixed(4) : 'unknown'}`);

  if (typeof cost !== 'number') {
    throw new Error('usage.cost was missing; stopping before any further spending.');
  }
  if (state.totalCostUsd > config.costCapUsd) {
    throw new Error(`Cost cap exceeded: $${state.totalCostUsd.toFixed(4)} > $${config.costCapUsd}.`);
  }
}

try {
  for (const asset of config.assets) {
    for (const model of config.models) {
      await generate(model, asset);
    }
  }
} finally {
  await saveReport();
}

console.log(`done · total recorded cost $${(state.totalCostUsd ?? 0).toFixed(4)}`);
console.log(`open ${path.join(resultsDir, 'index.html')}`);
