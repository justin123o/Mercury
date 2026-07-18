#!/usr/bin/env node
const { spawn } = require('child_process');
const path = require('path');

const tsxPath = require.resolve('tsx/dist/cli.mjs');
const scriptPath = path.join(__dirname, '../src/compile.ts');

const child = spawn(process.execPath, [tsxPath, scriptPath], {
  stdio: 'inherit'
});

child.on('close', (code) => {
  process.exit(code);
});