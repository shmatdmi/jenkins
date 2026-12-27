// Split only at function boundaries, targeting equal byte sizes.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const vm = require('node:vm');

const dir = __dirname;
const partDir = path.join(dir, 'parts');
const input = fs.readFileSync(path.join(dir, 'sast-million-lines.js'));
const partCount = 35;
const limit = 1024 * 1024;
const boundaries = [0];
let lines = 0;

for (let offset = 0; offset < input.length; offset += 1) {
  if (input[offset] === 10 && ++lines % 20 === 0) {
    if (input[offset - 1] !== 125) throw new Error('Expected the end of a function');
    boundaries.push(offset + 1);
  }
}
if (lines !== 1_000_000 || boundaries.length !== 50_001 || boundaries.at(-1) !== input.length) {
  throw new Error('Source file is not the expected complete million-line input');
}

const cuts = [0];
let boundaryIndex = 0;
for (let i = 1; i < partCount; i += 1) {
  const target = input.length * i / partCount;
  while (boundaryIndex + 1 < boundaries.length && boundaries[boundaryIndex + 1] < target) boundaryIndex += 1;
  const low = boundaries[boundaryIndex];
  const high = boundaries[boundaryIndex + 1];
  cuts.push(target - low <= high - target ? low : high);
}
cuts.push(input.length);

fs.mkdirSync(partDir, { recursive: true });
const paths = Array.from({ length: partCount }, (_, index) =>
  path.join(partDir, `part-${String(index + 1).padStart(2, '0')}.js`));
if (paths.some(file => fs.existsSync(file))) throw new Error('Part files already exist; refusing to overwrite them');

const combinedHash = crypto.createHash('sha256');
const sizes = [];
for (let i = 0; i < partCount; i += 1) {
  const part = input.subarray(cuts[i], cuts[i + 1]);
  if (part.length >= limit || part.length === 0) throw new Error(`Part ${i + 1} has invalid size`);
  new vm.Script(part.toString('utf8'), { filename: paths[i] });
  fs.writeFileSync(paths[i], part, { flag: 'wx' });
  combinedHash.update(part);
  sizes.push(part.length);
}
const combined = combinedHash.digest('hex');
const original = crypto.createHash('sha256').update(input).digest('hex');
if (combined !== original) throw new Error('Combined parts do not match the original file');
console.log(JSON.stringify({ parts: partCount, originalBytes: input.length, minBytes: Math.min(...sizes), maxBytes: Math.max(...sizes), sha256: original }));
