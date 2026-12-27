// Plan 500 distinct, valid JavaScript slices of exactly 900 KiB each.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');

const dir = __dirname;
const partDir = path.join(dir, 'parts');
const names = fs.readdirSync(partDir).filter(name => /^part-\d{2}\.js$/.test(name)).sort();
if (names.length !== 35) throw new Error('Expected 35 source parts');
const input = Buffer.concat(names.map(name => fs.readFileSync(path.join(partDir, name))));
if (crypto.createHash('sha256').update(input).digest('hex') !== 'a435b0b65df2196e58baf2a5b75702026a476c4635e0da74f279aa3d46087e7f') {
  throw new Error('Source parts do not match the original file');
}
const positions = [0];
let lines = 0;
for (let index = 0; index < input.length; index += 1) {
  if (input[index] === 10 && ++lines % 20 === 0) {
    if (input[index - 1] !== 125) throw new Error('Invalid function boundary');
    positions.push(index + 1);
  }
}
if (lines !== 1_000_000 || positions.length !== 50_001 || positions.at(-1) !== input.length) {
  throw new Error('Unexpected input file');
}
function positionAtOrBefore(target) {
  let low = 0;
  let high = positions.length - 1;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (positions[mid] <= target) low = mid;
    else high = mid - 1;
  }
  return positions[low];
}
const targetSize = 900 * 1024;
const count = 500;
const ranges = [];
for (let i = 0; i < count; i += 1) {
  const name = `code_${String(i + 1).padStart(4, '0')}.js`;
  const header = `// Synthetic SAST test file ${String(i + 1).padStart(4, '0')}\n`;
  const start = positionAtOrBefore(Math.floor(i * (input.length - targetSize) / (count - 1)));
  const end = positionAtOrBefore(start + targetSize - Buffer.byteLength(header) - 5);
  const length = end - start;
  const padding = targetSize - Buffer.byteLength(header) - length;
  if (length <= 0 || padding < 5) throw new Error(`Invalid slice ${name}`);
  if (i === 0 || i === 249 || i === 499) {
    new vm.Script(header + input.subarray(start, end).toString('utf8') + '/*' + ' '.repeat(padding - 5) + '*/\n', { filename: name });
  }
  ranges.push({ name, header, start, length, padding });
}
fs.writeFileSync(path.join(dir, 'ranges-500.json'), JSON.stringify(ranges), { flag: 'wx' });
console.log(JSON.stringify({ files: ranges.length, bytesPerFile: targetSize, totalBytes: targetSize * ranges.length }));
