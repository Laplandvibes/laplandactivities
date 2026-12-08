#!/usr/bin/env node
// Ajaa scripts/hintarivi-koe.ts: paketoi sen rolldownilla (Viten oma paketoija) väliaikaiskansioon ja ajaa.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const juuri = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const kansio = mkdtempSync(path.join(tmpdir(), 'hintarivi-koe-'));
const ulos = path.join(kansio, 'koe.mjs');
const bin = path.join(juuri, 'node_modules', 'rolldown', 'bin', 'cli.mjs');
try {
  const p = spawnSync(process.execPath, [bin, 'scripts/hintarivi-koe.ts', '--platform', 'node', '--format', 'esm', '-o', ulos, '--silent'], { cwd: juuri, stdio: 'inherit' });
  if (p.status !== 0) process.exitCode = p.status ?? 1;
  else process.exitCode = spawnSync(process.execPath, [ulos], { cwd: juuri, stdio: 'inherit' }).status ?? 1;
} finally {
  rmSync(kansio, { recursive: true, force: true });
}
