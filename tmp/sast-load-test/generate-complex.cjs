// Generate syntactically valid JavaScript with branching interprocedural flows.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const outputDir = path.join(__dirname, 'complex-20');
const target = 900 * 1024;
fs.mkdirSync(outputDir, { recursive: true });
const files = Array.from({ length: 20 }, (_, i) => path.join(outputDir, `complex_${String(i + 1).padStart(2, '0')}.js`));
if (files.some(file => fs.existsSync(file))) throw new Error('Some target files already exist');

for (let fileIndex = 0; fileIndex < files.length; fileIndex += 1) {
  const chunks = [`// Synthetic SAST complexity test ${fileIndex + 1}\n'use strict';\n`];
  let length = Buffer.byteLength(chunks[0]);
  for (let i = 0; ; i += 1) {
    const previous = Math.max(0, i - 1);
    const midpoint = Math.floor(i / 2);
    const earlier = Math.max(0, i - 7);
    const dispatch = i === 0 ? '' : `
    if (score % 3 === 0) result = stage_${previous}(next, result);
    else if (score % 3 === 1) result = stage_${midpoint}(next, result);
    else result = stage_${earlier}(next, result);`;
    const fn = `function stage_${i}(context, record) {
  const input = record && typeof record === 'object' ? record : { text: String(record ?? '') };
  let text = String(input.text ?? '');
  const flags = context && Array.isArray(context.flags) ? context.flags : [];
  let score = Number.isFinite(input.score) ? input.score : ${fileIndex + (i % 41)};
  for (let cursor = 0; cursor < text.length && cursor < ${100 + (i % 83)}; cursor += 1) {
    const code = text.charCodeAt(cursor);
    if (code % ${3 + (i % 11)} === 0) score += code;
    else if (code > ${64 + (i % 31)}) score -= code % ${2 + (i % 13)};
    else score += cursor % ${2 + (i % 7)};
  }
  const tags = flags.filter(flag => typeof flag === 'string').slice(0, ${3 + (i % 9)});
  if (text.length > ${100 + (i % 101)} && tags.includes('strict')) text = text.trim();
  else if (score < ${i % 121}) text = text.toLowerCase();
  else if (/^[A-Za-z0-9 _-]+$/.test(text)) text = text.replace(/\\s+/g, ' ');
  switch (Math.abs(score) % 4) {
    case 0: score += tags.length; break;
    case 1: score -= text.length; break;
    case 2: score = Math.floor(score / 2); break;
    default: score = Math.abs(score); break;
  }
  let result = { ...input, text, score, tags, batch: ${fileIndex}, stage: ${i} };
  if (context && Number.isInteger(context.depth) && context.depth > 0) {
    const next = { ...context, depth: context.depth - 1 };${dispatch}
  }
  return result;
}
`;
    const bytes = Buffer.byteLength(fn);
    if (length + bytes + 5 > target) break;
    chunks.push(fn);
    length += bytes;
  }
  const padding = target - length;
  chunks.push('/*' + ' '.repeat(padding - 5) + '*/\n');
  const text = chunks.join('');
  if (Buffer.byteLength(text) !== target) throw new Error('Incorrect output size');
  new vm.Script(text, { filename: files[fileIndex] });
  fs.writeFileSync(files[fileIndex], text, { flag: 'wx' });
}
console.log(JSON.stringify({ files: files.length, bytesPerFile: target }));
