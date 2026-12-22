#!/usr/bin/env node
import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const skillSrc = join(repoRoot, 'skills', 'craftmotion');
const designTemplate = join(skillSrc, 'references', 'DESIGN.example.md');

const args = new Set(process.argv.slice(2));

if (args.has('--help') || args.has('-h')) {
  console.log(`
craftmotion CLI

Usage:
  npx craftmotion            Install skill into ./.agents/skills/craftmotion
  npx craftmotion --global   Install skill into ~/.gemini/config/skills/craftmotion
  npx craftmotion --design   Copy starter DESIGN.md into the current directory
  npx craftmotion --help     Show this help message
`);
  process.exit(0);
}

if (args.has('--design')) {
  const dest = resolve(process.cwd(), 'DESIGN.md');
  if (existsSync(dest)) {
    console.log('DESIGN.md already exists in this directory (skipped).');
  } else {
    cpSync(designTemplate, dest);
    console.log('Created ./DESIGN.md from craftmotion starter template.');
  }
  process.exit(0);
}

const isGlobal = args.has('--global') || args.has('-g');
const targetDir = isGlobal
  ? join(homedir(), '.gemini', 'config', 'skills', 'craftmotion')
  : resolve(process.cwd(), '.agents', 'skills', 'craftmotion');

mkdirSync(dirname(targetDir), { recursive: true });
cpSync(skillSrc, targetDir, { recursive: true });
console.log(`Installed craftmotion skill to ${targetDir}`);
console.log('Tip: Run "npx craftmotion --design" to create a starter DESIGN.md.');
