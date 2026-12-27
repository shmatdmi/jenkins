// Generate a reproducible million-line JavaScript file for SAST load testing.
const fs = require('node:fs');
const path = require('node:path');
const { once } = require('node:events');

const outputPath = path.join(__dirname, 'sast-million-lines.js');
const functionCount = 50_000;
let state = 20261217;
function randomInt(max) {
  state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
  return state % max;
}

async function main() {
  const output = fs.createWriteStream(outputPath, { flags: 'wx', encoding: 'utf8' });
  for (let index = 0; index < functionCount; index += 1) {
    const factor = 1 + randomInt(97);
    const offset = randomInt(10000);
    const precision = [10, 100, 1000, 10000][randomInt(4)];
    const adjusted = [
      `(value + ${offset}) * ${factor}`,
      `(value - ${offset}) * ${factor}`,
      `Math.abs(value) + ${offset} / ${factor}`,
      `Math.max(value, ${offset}) / ${factor}`,
      `Math.min(value, ${offset}) * ${factor}`,
    ][randomInt(5)];
    const lines = [
      `function calculateBatch${index}(input) {`,
      '  const values = Array.isArray(input) ? input : [];',
      `  let total = ${randomInt(101)};`,
      '  let count = 0;',
      '  let min = Infinity;',
      '  let max = -Infinity;',
      '  for (const value of values) {',
      '    if (typeof value !== "number" || !Number.isFinite(value)) continue;',
      `    const adjusted = ${adjusted};`,
      '    total += adjusted;',
      '    count += 1;',
      '    min = Math.min(min, adjusted);',
      '    max = Math.max(max, adjusted);',
      '  }',
      '  const average = count ? total / count : 0;',
      '  const span = count ? max - min : 0;',
      `  const score = Math.round((average + span) * ${precision}) / ${precision};`,
      '  const result = { total, count, average, span, score };',
      '  return Object.freeze(result);',
      '}',
    ];
    if (lines.length !== 20) throw new Error('Unexpected function size');
    if (!output.write(lines.join('\n') + '\n')) await once(output, 'drain');
  }
  output.end();
  await once(output, 'finish');
  console.log(`Created ${outputPath}: ${functionCount * 20} lines`);
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
