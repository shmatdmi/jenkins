function calculateBatch0(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1419) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7138 / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch2(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3677) / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch3(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6908) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch4(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6655) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch5(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8710) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch6(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9121) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch7(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7456) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch8(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8515) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch9(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2666) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch10(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1333 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch11(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1268) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch12(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3959) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch13(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8462) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch14(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7097) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch15(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2120) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch16(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8507) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch17(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7682) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch18(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4445) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch19(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6460) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch20(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1215) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch21(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4278) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch22(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3665) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch23(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4480) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch24(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1987 / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9338) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9957) / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9428 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch28(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1399) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch29(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2894) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch30(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6553) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch31(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9912) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1819) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6850) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5165) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch35(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9116) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch36(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4767) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch37(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1110) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8369) / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 960) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch40(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3939) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch41(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 122 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch42(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6325) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch43(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 212 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch44(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9271) / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch45(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5006) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch46(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2873) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch47(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1608) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch48(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9963 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch49(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 242) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch50(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8381) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch51(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1596 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch52(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9007 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch53(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 774 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch54(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1553) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch55(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2480) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch56(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7011) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch57(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6186) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch58(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 965 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch59(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3828) / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch60(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6359 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch61(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2830 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch62(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2697) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch63(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4264 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch64(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3931) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch65(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2578 / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch66(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 669 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch67(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6492) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch68(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4063) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch69(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3798) / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch70(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8881) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch71(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2880 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch72(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9331 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch73(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2842) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch74(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2549) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch75(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1316) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch76(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2039) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch77(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3662) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch78(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5065) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch79(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2872 / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch80(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6011 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch81(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7746) / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch82(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5197 / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch83(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2188) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch84(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3887 / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch85(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3238) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch86(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4289) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch87(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7136) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch88(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2611) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch89(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7706) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch90(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 453) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch91(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3652) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch92(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4631 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch93(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 590) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch94(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3161) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch95(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4872 / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch96(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1659) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch97(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7778) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch98(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1021) / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch99(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6556) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch100(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5423) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch101(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2838) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch102(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2801) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch103(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1280 / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch104(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9427) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch105(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 746 / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch106(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4869) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch107(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8148) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch108(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7607) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch109(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6062) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch110(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4425) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch111(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 72) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch112(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9483) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch113(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6674) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch114(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8349) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch115(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6060) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch116(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2111 / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch117(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1670) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch118(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5793) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch119(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9616) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch120(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6979) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch121(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5146) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch122(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 437) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch123(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8372) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch124(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8759) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch125(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2750) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch126(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7705 / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch127(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6232) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch128(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 411) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch129(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4786) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch130(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5949) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch131(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2972) / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch132(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7647) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch133(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3110) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch134(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 289) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch135(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4896) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch136(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3299) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch137(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5466) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch138(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 693) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch139(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5956) / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch140(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4775) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch141(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8190) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch142(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1481) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch143(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4392 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch144(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8491) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch145(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4274) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch146(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5597) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch147(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1772) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch148(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3263) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch149(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6774) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch150(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1521) / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch151(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4464) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch152(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1827) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch153(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7690) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch154(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5477 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch155(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3476) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch156(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7447) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch157(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8350 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch158(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3977) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch159(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7160) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch160(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5467) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch161(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5634) / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch162(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2189) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch163(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5548) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch164(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1231) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch165(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7494) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch166(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 337) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch167(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 432) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch168(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7875) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch169(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4682) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch170(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 789) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch171(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 596) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch172(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6615) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch173(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3086) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch174(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3833) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch175(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8632) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch176(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9947) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch177(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4786 / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch178(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3597) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch179(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1324) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch180(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8623) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch181(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2662 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch182(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7649) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch183(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9600) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch184(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6723) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch185(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9754) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch186(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3493) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch187(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8836 / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch188(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6375) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch189(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6190) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch190(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1289) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch191(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 792) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch192(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 907) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch193(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 418 / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch194(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5373) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch195(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5644) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch196(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2703) / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch197(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7686 / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch198(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5361) / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch199(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2560) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch200(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3603) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch201(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8602 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch202(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8469 / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch203(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7716 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch204(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6951) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch205(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6254 / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch206(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1561) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch207(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5320) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch208(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8747) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch209(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6738) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch210(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3309) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch211(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6380) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch212(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5503) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch213(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6854) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch214(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4593) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch215(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5504) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch216(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 163) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch217(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 986) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch218(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2245 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch219(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9524 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch220(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1975 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch221(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9422 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch222(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4137) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch223(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9992) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch224(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8795 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch225(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1634) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch226(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8141) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch227(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2652) / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch228(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8399 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch229(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6086) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch230(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6609) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch231(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6624) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch232(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 675) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch233(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2666) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch234(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3109) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch235(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2756) / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch236(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3879) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch237(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7550) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch238(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9929) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch239(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8600) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch240(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3179) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch241(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2130 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch242(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9997) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch243(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1228 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch244(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2911) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch245(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5686) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch246(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2673 / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch247(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6032 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch248(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3091) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch249(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8970) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch250(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5557 / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch251(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7700) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch252(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 359) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch253(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 958) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch254(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6793) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch255(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9240) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch256(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9995) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch257(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2546) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch258(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2029 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch259(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2924) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch260(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7167) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch261(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8502) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch262(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8753) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch263(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1344) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch264(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4435) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch265(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7546) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch266(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1221) / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch267(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6356) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch268(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7063) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch269(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9294) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch270(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5865) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch271(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4232) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch272(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6811 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch273(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7250) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch274(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3229) / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch275(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7116) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch276(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3183) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch277(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8086) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch278(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1857) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch279(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3008) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch280(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8083) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch281(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3818 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch282(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9797) / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch283(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6132) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch284(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2983) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch285(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6174) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch286(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 601) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch287(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1928) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch288(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5243) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch289(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6114) / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch290(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 173) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch291(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3548) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch292(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 367) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch293(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1446) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch294(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7185) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch295(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 704) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch296(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3747) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch297(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9146 / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch298(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5381) / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch299(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1652) / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch300(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9623 / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch301(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5454) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch302(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4185) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch303(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5000) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch304(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4715) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch305(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9970) / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch306(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6061 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch307(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8732) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch308(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1167) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch309(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7206) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch310(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 129) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch311(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1632) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch312(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2051) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch313(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3578 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch314(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1989) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch315(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9268) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch316(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 983) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch317(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6686) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch318(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6681) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch319(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1176) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch320(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1371) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch321(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8770 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch322(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5421) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch323(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 460) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch324(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7279) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch325(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2950) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch326(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8833) / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch327(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6656) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch328(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9923) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch329(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4010) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch330(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 709) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch331(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8868) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch332(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3543) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch333(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5166) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch334(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1369) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch335(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3416) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch336(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4539 / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch337(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7042) / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch338(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3965) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch339(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6908) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch340(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1519) / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch341(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1494) / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch342(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1601) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch343(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2368) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch344(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9763 / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch345(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1530) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch346(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4405 / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch347(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4868 / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch348(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8951 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch349(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7390) / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch350(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4041 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch351(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9832) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch352(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4011) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch353(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3938) / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch354(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4109) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch355(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5740) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch356(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9695) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch357(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3638) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch358(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1345) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch359(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4528) / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch360(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6723) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch361(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5802) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch362(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 277 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch363(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3428) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch364(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7783 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch365(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1918 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch366(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9081) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch367(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5496) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch368(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 27) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch369(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6802) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch370(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1309) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch371(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1324) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch372(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4111) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch373(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8214) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch374(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3809) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch375(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3648) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch376(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6803) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch377(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8890) / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch378(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7269 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch379(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9668) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch380(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 343 / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch381(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2126) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch382(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6057 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch383(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4248 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch384(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5963) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch385(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8514) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch386(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4989 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch387(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3020) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch388(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1919) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch389(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2950) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch390(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1201 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch391(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7616 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch392(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1427) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch393(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1530) / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch394(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 517) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch395(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5956 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch396(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6647) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch397(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1662) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch398(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4169) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch399(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9688) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch400(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2907) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch401(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6466 / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch402(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6765) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch403(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7804) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch404(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4031) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch405(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2630) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch406(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3121 / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch407(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9984) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch408(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9315) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch409(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6698) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch410(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1461 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch411(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6420) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch412(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2887) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch413(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7198) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch414(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3177 / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch415(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3208) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch416(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6939) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch417(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9090) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch418(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7597) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch419(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6668) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch420(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6175) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch421(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6438) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch422(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5601) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch423(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9888) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch424(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9171) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch425(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3434 / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch426(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7701 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch427(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1460 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch428(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6823) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch429(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9294) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch430(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2441) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch431(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8760) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch432(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3707) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch433(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 242) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch434(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7901) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch435(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1020) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch436(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4287 / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch437(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8822) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch438(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6625) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch439(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1152) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch440(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9667) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch441(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6634) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch442(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 405 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch443(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9556) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch444(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7767) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch445(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 558 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch446(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1033 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch447(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4408) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch448(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3819 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch449(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5730) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch450(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3885) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch451(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9900) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch452(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1791) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch453(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4950) / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch454(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 577) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch455(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5984) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch456(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4019 / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch457(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6282) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch458(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1461) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch459(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5556 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch460(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5751) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch461(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 286) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch462(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7593) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch463(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9800) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch464(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2827) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch465(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3106 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch466(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6589) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch467(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9084) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch468(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2287 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch469(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8870) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch470(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5649) / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch471(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4896) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch472(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9971 / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch473(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8314) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch474(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 885 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch475(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8708 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch476(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5031) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch477(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 734) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch478(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5033 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch479(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7976) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch480(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7691) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch481(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5490) / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch482(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4701) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch483(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4780) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch484(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6015 / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch485(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 854) / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch486(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8289) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch487(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3104) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch488(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9779) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch489(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 74) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch490(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3973) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch491(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 948 / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch492(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5143 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch493(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1758) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch494(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 393 / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch495(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6104) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch496(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2171) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch497(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2434) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch498(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9005 / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch499(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8956) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch500(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6063) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch501(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3670) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch502(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4129) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch503(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2336) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch504(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2083) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch505(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1178) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch506(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2229) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch507(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8708) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch508(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6295) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch509(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9790) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch510(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7657) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch511(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2952) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch512(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9515) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch513(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6194) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch514(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7901) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch515(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2220) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch516(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4015) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch517(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7222) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch518(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8913) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch519(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7232) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch520(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7299) / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch521(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5450) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch522(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3477) / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch523(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 132 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch524(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7463) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch525(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5182) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch526(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6793) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch527(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8808) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch528(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8923) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch529(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6370) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch530(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5629) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch531(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6444) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch532(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6159) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch533(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2118 / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch534(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7537) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch535(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2560) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch536(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2195) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch537(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2602) / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch538(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1717) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch539(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1476 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch540(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2039 / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch541(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 366) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch542(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6569) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch543(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2696) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch544(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9051) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch545(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8066) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch546(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2125) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch547(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3868 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch548(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5359) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch549(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5126 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch550(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6865) / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch551(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6912) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch552(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1763) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch553(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2874) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch554(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5349) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch555(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3508) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch556(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9447) / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch557(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9902) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch558(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4409) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch559(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5256 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch560(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6363) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch561(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 50) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch562(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3133) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch563(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 796) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch564(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8335) / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch565(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9222) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch566(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 177) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch567(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2624) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch568(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8131) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch569(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7898) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch570(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9989) / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch571(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1428) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch572(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8903) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch573(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4046) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch574(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3801) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch575(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2184) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch576(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4043) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch577(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4802 / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch578(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3837) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch579(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 220) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch580(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2943) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch581(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4454) / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch582(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7281 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch583(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4064) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch584(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8099) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch585(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3450) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch586(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8325) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch587(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8564) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch588(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2103) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch589(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4206) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch590(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8745 / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch591(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9816) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch592(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5755) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch593(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4786) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch594(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7901) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch595(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2812) / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch596(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 863) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch597(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3398) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch598(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4369) / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch599(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 256) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch600(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 163) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch601(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7610 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch602(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 229 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch603(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 884 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch604(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7799) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch605(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 286) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch606(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6569) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch607(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1528) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch608(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5627) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch609(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4386) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch610(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2989) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch611(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6028) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch612(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6767) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch613(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8502) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch614(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1425 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch615(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8576) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch616(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2867) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch617(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3514 / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch618(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1797) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch619(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 692) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch620(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4487) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch621(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1550) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch622(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9673) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch623(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8472) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch624(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9051) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch625(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8882) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch626(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2509) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch627(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4028) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch628(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1823) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch629(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3766 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch630(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1265) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch631(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6560) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch632(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2899) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch633(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4810) / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch634(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6277) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch635(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6548) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch636(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 391) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch637(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7486) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch638(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9161) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch639(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7048) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch640(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8331) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch641(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3682) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch642(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3837) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch643(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4076) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch644(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4751) / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch645(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3974) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch646(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1281) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch647(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1008 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch648(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9667) / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch649(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9226) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch650(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4997) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch651(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9668) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch652(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2631) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch653(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2446) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch654(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2249) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch655(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6936 / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch656(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1595) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch657(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4114) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch658(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9245) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch659(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2940) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch660(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2623) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch661(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8262) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch662(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 849) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch663(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5200) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch664(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5283) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch665(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3210) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch666(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4517 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch667(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3028) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch668(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2615) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch669(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6510) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch670(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2937) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch671(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9384) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch672(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1963 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch673(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1138) / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch674(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2237 / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch675(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8700) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch676(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7327 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch677(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5574) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch678(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 369) / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch679(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2592) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch680(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4547) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch681(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2794) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch682(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3221) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch683(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3172 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch684(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6023) / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch685(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9054 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch686(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1305) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch687(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9832) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch688(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4827 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch689(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6546) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch690(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6589) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch691(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 668 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch692(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9071) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch693(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 118) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch694(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5713) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch695(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5920) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch696(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1411) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch697(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6346) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch698(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1989 / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch699(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2020 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch700(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1975 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch701(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 686) / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch702(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9849) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch703(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6200) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch704(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5131) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch705(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6786 / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch706(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1053 / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch707(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 380) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch708(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7439) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch709(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6822) / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch710(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5633) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch711(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7120) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch712(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2483) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch713(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 842 / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch714(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1605) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch715(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8676) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch716(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8423 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch717(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4110) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch718(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3337) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch719(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1512) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch720(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 59) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch721(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6530 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch722(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7325) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch723(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 700) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch724(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7599) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch725(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4086) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch726(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 801 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch727(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1024) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch728(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6195) / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch729(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1098 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch730(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6389) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch731(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3124) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch732(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9431) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch733(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2286) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch734(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3513) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch735(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9480 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch736(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9019 / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch737(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6834) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch738(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2045) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch739(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5740 / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch740(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5951 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch741(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4646) / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch742(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7441) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch743(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7168) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch744(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8195) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch745(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6042) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch746(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5941) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch747(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6148) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch748(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7047) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch749(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6590) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch750(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5433) / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch751(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5240) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch752(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 107) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch753(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7890) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch754(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1245) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch755(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1852) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch756(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4447) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch757(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2918) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch758(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 961) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch759(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8896) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch760(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7811) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch761(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1466) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch762(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 661 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch763(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 324 / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch764(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4807 / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch765(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1454 / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch766(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4617) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch767(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5528) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch768(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3611) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch769(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4482) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch770(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8573) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch771(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 252) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch772(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3535 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch773(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3974) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch774(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2289) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch775(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7872) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch776(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6147) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch777(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8186) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch778(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5381) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch779(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5348) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch780(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3383) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch781(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 638) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch782(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1753) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch783(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6712) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch784(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5771) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch785(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4146) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch786(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4333 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch787(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7196 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch788(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1071) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch789(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2774) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch790(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7985) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch791(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3184) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch792(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7955) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch793(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4794) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch794(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5701) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch795(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8212) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch796(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2199) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch797(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7278) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch798(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7145 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch799(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7672) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch800(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6875 / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch801(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1810) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch802(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1005) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch803(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2828 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch804(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6079) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch805(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8550) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch806(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 97) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch807(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7744) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch808(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9731 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch809(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3114 / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch810(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6213) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch811(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1236) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch812(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5079) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch813(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4750) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch814(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6233) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch815(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5128) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch816(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8539) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch817(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6882) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch818(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9581) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch819(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3244) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch820(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4143) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch821(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8630) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch822(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8977) / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch823(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8208) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch824(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 771 / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch825(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 954) / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch826(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4949) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch827(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5764) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch828(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9159) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch829(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4014 / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch830(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1337) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch831(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5448) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch832(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2875) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch833(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9778) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch834(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8605) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch835(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3932) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch836(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4687) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch837(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 118) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch838(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9617) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch839(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5968) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch840(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2083 / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch841(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8378) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch842(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 789) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch843(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1268) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch844(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5943) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch845(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9886 / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch846(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9881) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch847(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7528) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch848(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 587 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch849(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2786 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch850(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4285 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch851(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5356) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch852(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2847) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch853(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8054) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch854(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2577 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch855(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8960) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch856(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7443) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch857(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5050) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch858(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 613) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch859(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9860) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch860(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2103) / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch861(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5678) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch862(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5321) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch863(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 824 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch864(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8251) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch865(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 930) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch866(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4941) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch867(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 172) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch868(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 271) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch869(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1942) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch870(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 321) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch871(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4288) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch872(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8787) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch873(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2986) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch874(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6709) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch875(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2692) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch876(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4055) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch877(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4062) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch878(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6185) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch879(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4456 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch880(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7483) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch881(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2018 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch882(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9229) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch883(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2332) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch884(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1583 / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch885(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2838) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch886(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 849 / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch887(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1104) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch888(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3491 / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch889(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7418) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch890(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9333 / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch891(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4468) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch892(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4423) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch893(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5230) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch894(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4297) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch895(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2792) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch896(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8443) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch897(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9394) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch898(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5181 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch899(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1596 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch900(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7071) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch901(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2582) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch902(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3217) / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch903(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5936) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch904(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1651 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch905(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7658) / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch906(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6821) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch907(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2548) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch908(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 951) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch909(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9646 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch910(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1113 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch911(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3480) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch912(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8187) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch913(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3618) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch914(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 317) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch915(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7228) / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch916(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7263) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch917(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2774) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch918(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9281) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch919(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8272) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch920(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8771 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch921(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9034 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch922(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6517) / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch923(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8756) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch924(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 263) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch925(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3502) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch926(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5945) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch927(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3848) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch928(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6875 / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch929(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 882) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch930(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8797) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch931(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9804) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch932(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8319 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch933(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6710 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch934(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7329 / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch935(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8592) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch936(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4931) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch937(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9162) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch938(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1925) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch939(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8484) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch940(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5143 / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch941(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1470) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch942(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7705 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch943(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1896) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch944(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6939) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch945(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8210 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch946(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6941) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch947(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1132) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch948(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9311) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch949(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1062) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch950(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4897) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch951(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9360) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch952(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2883) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch953(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 698) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch954(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2821) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch955(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7092) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch956(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2631 / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch957(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2974) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch958(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7721) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch959(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8920 / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch960(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3067) / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch961(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9986 / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch962(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6861 / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch963(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9836) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch964(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5983) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch965(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5110) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch966(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 513) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch967(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4128) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch968(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9923) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch969(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4090) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch970(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6181) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch971(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9828) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch972(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3191) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch973(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4126) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch974(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1481) / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch975(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5912 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch976(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4075) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch977(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3410) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch978(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2797) / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch979(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6684) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch980(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2367) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch981(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4310 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch982(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 33) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch983(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9344) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch984(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2467 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch985(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1146) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch986(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8741) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch987(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5524) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch988(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6103 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch989(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1294) / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch990(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4153) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch991(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9960) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch992(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9115) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch993(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 178) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch994(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4749) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch995(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8284) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch996(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9135) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch997(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3862 / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch998(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6753) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch999(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1568) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1000(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9555) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1001(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6970 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1002(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6293) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1003(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1108) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1004(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1335) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1005(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3854) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1006(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5033) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1007(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8760) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1008(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 619) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1009(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3010 / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1010(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8589 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1011(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8076) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1012(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8991) / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1013(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5238) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1014(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8561) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1015(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8464) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1016(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1203 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1017(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4346 / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1018(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3541) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1019(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3412 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1020(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6823) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1021(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5054) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1022(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4953) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1023(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5128) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1024(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5915) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1025(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1922) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1026(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4029) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1027(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9772 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1028(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9359) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1029(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 566) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1030(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 753) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1031(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8720) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1032(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6499) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1033(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 266 / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1034(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4213 / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1035(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7460 / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1036(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3863) / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1037(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2062) / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1038(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3433) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1039(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7992) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1040(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 987) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1041(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6978 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1042(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3917) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1043(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7532) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1044(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8847) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1045(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7270) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1046(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7777) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1047(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 336) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1048(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1699) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1049(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2202 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1050(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3621) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1051(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4500 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1052(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1687) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1053(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1422 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1054(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6905) / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1055(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2312) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1056(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7755) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1057(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9154 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1058(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1389) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1059(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8588) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1060(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3455 / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1061(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3526 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1062(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8753) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1063(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8656) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1064(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3171 / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1065(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6266) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1066(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7957) / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1067(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2996) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1068(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4743) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1069(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4510) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1070(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4233) / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1071(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2776) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1072(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2171) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1073(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7682) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1074(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2685) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1075(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1532) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1076(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2223) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1077(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4534) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1078(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3809) / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1079(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6544) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1080(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9011) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1081(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1850) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1082(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4149) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1083(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7732) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1084(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7271) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1085(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1102 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1086(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3865) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1087(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1016) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1088(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8795) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1089(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5506) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1090(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1597) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1091(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4348) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1092(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3439) / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1093(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4454) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1094(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7713) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1095(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2416) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1096(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8211) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1097(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7898) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1098(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2677) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1099(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9732) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1100(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1399 / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1101(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6718) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1102(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9353) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1103(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2008) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1104(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5371) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1105(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2850) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1106(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7693) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1107(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9996) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1108(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6511) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1109(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9974) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1110(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 801) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1111(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3936 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1112(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7939) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1113(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5658) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1114(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7429) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1115(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4548) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1116(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 903 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1117(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5374) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1118(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7577) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1119(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3176) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1120(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7403 / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1121(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5378) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1122(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4541 / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1123(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3628) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1124(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6543) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1125(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3062 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1126(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8017) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1127(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7120) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1128(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8115) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1129(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6026) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1130(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2293) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1131(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4884) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1132(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7415) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1133(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8558) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1134(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3193) / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1135(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6200) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1136(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1659) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1137(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8018) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1138(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8749 / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1139(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1692) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1140(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7023) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1141(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4534) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1142(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4433) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1143(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5440 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1144(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2211) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1145(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8522 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1146(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9125) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1147(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8884) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1148(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1479) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1149(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9870 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1150(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1449 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1151(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4232) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1152(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7227) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1153(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 162) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1154(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3597) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1155(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1036) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1156(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9807 / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1157(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3286 / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1158(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1585) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1159(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2448) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1160(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1011) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1161(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8634 / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1162(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7861) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1163(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2756) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1164(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 647 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1165(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7774) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1166(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2633 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1167(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 184) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1168(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3611) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1169(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6786 / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1170(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7261 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1171(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6124) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1172(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4287) / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1173(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7974) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1174(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1105) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1175(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1952) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1176(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8003) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1177(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5978) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1178(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2853) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1179(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4468) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1180(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6759 / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1181(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4574) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1182(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9481) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1183(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9352) / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1184(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2603) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1185(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 130) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1186(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1853) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1187(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5436 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1188(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5487) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1189(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1654 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1190(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1057) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1191(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8752) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1192(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6659 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1193(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7050 / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1194(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6501 / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1195(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2852) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1196(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5111) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1197(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8350) / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1198(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1625) / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1199(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5816) / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1200(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3675) / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1201(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7042) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1202(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6237) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1203(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2460) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1204(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5935) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1205(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8054) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1206(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8753) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1207(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6928) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1208(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3123) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1209(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6090 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1210(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 181) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1211(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4820) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1212(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 663) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1213(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1934) / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1214(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1929 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1215(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3432) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1216(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1259) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1217(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7138 / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1218(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8589) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1219(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6428) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1220(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1055) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1221(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6214) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1222(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2497) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1223(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9760) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1224(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9971) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1225(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7834) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1226(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7877 / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1227(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4468) / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1228(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6391 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1229(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4846) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1230(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6601 / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1231(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1160 / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1232(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8507) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1233(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8258) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1234(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2989 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1235(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5196) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1236(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5631) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1237(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1350) / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1238(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7921) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1239(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5312) / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1240(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2419 / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1241(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7562) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1242(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5221) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1243(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4068) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1244(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1383) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1245(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4158) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1246(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2345) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1247(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2168) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1248(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1611) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1249(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4626) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1250(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 93 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1251(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5164) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1252(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9199) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1253(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 310) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1254(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3505) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1255(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4464) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1256(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7491) / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1257(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7370) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1258(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9605 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1259(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9396) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1260(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3527) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1261(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8062) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1262(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6473) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1263(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2120) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1264(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 43) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1265(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4194 / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1266(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6429) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1267(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 380) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1268(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6031 / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1269(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2438) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1270(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1505) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1271(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1904) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1272(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3187) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1273(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6218) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1274(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2741) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1275(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8020) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1276(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5975) / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1277(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7806) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1278(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5945) / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1279(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1800 / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1280(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2763) / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1281(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4914) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1282(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4253) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1283(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1644) / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1284(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2415) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1285(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8806) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1286(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9697) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1287(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5232) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1288(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 99) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1289(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8090) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1290(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2661) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1291(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1924 / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1292(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9831) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1293(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3966 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1294(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9113 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1295(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 808) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1296(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5499) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1297(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2082) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1298(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7069) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1299(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2908) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1300(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5823) / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1301(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9302 / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1302(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9601 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1303(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4880 / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1304(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1651) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1305(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3930) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1306(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8165) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1307(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3092) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1308(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2247) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1309(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9198) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1310(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3129) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1311(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2072) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1312(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7211 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1313(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1906) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1314(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3261) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1315(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6604) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1316(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1119 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1317(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1862) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1318(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5521) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1319(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2400) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1320(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8419) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1321(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6842 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1322(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5157) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1323(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8836) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1324(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4775) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1325(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8286) / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1326(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8393) / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1327(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 952) / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1328(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3595) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1329(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6146) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1330(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9725) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1331(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3820) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1332(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3503 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1333(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8742) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1334(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4657) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1335(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3088) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1336(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3779) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1337(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2394 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1338(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2165) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1339(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2788 / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1340(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4983) / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1341(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1710) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1342(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4073 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1343(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9752) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1344(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 843) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1345(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8386) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1346(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5501) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1347(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9628) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1348(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5535) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1349(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1158) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1350(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1553) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1351(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4272) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1352(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 115) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1353(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1114) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1354(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3973) / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1355(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9412 / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1356(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9399) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1357(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8398 / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1358(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7145) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1359(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1416) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1360(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1035 / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1361(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6786) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1362(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 813) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1363(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4892) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1364(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 79 / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1365(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5558) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1366(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1729) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1367(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 640) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1368(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2579) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1369(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5834) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1370(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 661) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1371(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3108) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1372(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2423 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1373(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1182) / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1374(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3321) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1375(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1336) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1376(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2123) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1377(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4130) / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1378(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1773) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1379(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1852) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1380(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3807 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1381(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3670) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1382(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1793) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1383(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9824) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1384(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7187 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1385(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1738) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1386(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8533) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1387(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2724) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1388(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8199) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1389(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9550) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1390(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 681 / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1391(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4568) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1392(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2507) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1393(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8690) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1394(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8349) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1395(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2156) / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1396(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9071) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1397(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7958) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1398(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4705) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1399(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5024) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1400(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5395) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1401(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1818) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1402(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2933 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1403(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5252) / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1404(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9783) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1405(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7806 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1406(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 601) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1407(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9528) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1408(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1019 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1409(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9682) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1410(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9069) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1411(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7852) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1412(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6591) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1413(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5190) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1414(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6369) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1415(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6000 / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1416(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8675) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1417(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1258 / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1418(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 805 / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1419(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3044) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1420(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2647) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1421(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3230) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1422(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6793 / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1423(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2504) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1424(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8795 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1425(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5426 / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1426(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 61) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1427(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 492) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1428(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4623 / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1429(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2966) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1430(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3601) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch1431(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1696) / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
