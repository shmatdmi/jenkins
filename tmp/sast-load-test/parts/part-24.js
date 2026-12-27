function calculateBatch32864(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3995 / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32865(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3074) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32866(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9389) / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32867(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 396 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32868(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 111) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32869(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5430) / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32870(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7953) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32871(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1424) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32872(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8851) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32873(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 858) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32874(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 741) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32875(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4628) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32876(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1815) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32877(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7966) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32878(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6329) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32879(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6904) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32880(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6315) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32881(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6930) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32882(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9325) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32883(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8668) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32884(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7071) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32885(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5478) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32886(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 257) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32887(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3888 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32888(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 659 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32889(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9994 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32890(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3237 / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32891(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7012) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32892(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2119) / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32893(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 174) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32894(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7769 / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32895(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5112) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32896(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4907) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32897(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5906) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32898(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4525) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32899(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2076) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32900(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4287) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32901(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7686) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32902(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2705) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32903(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7376) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32904(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4403) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32905(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 954 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32906(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5413) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32907(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1780) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32908(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6807) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32909(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7982) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32910(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2937) / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32911(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3992 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32912(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3819 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32913(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9458 / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32914(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1357) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32915(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2396 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32916(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3807) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32917(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1670) / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32918(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 529) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32919(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9232) / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32920(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 819 / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32921(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7018) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32922(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7109) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32923(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6916) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32924(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2263 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32925(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5470) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32926(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3577) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32927(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1560) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32928(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9387) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32929(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 786) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32930(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5533) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32931(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 828 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32932(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2495) / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32933(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4966) / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32934(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7281) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32935(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8864 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32936(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5219) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32937(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6458) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32938(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8917 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32939(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3972) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32940(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1031) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32941(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4382) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32942(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4809) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32943(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4616) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32944(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8331) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32945(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5810) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32946(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4109) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32947(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6284) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32948(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7423) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32949(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2262) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32950(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1169) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32951(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5776) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32952(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5587) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32953(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7178 / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32954(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5813) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32955(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5284 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32956(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7207) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32957(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1214) / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32958(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7689 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32959(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7032) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32960(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1515) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32961(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3218) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32962(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 749) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32963(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5308) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32964(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3151 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32965(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1670) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32966(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4097) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32967(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7856) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32968(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1747) / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32969(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7578) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32970(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9973) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32971(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2260) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32972(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1015) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32973(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7262) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32974(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9321) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32975(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5896) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32976(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7451) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32977(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4514 / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32978(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5837) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32979(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3884) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32980(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4415) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32981(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4774) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32982(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4481 / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32983(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4000) / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32984(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6163) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32985(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7418 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32986(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5221) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32987(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9892) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32988(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8791) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32989(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8670 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32990(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1897) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32991(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6280) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32992(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3355) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32993(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 290) / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32994(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2813 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32995(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3020 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32996(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2591 / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32997(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7494 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32998(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1697) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch32999(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2400 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33000(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2291) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33001(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9754 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33002(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9845 / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33003(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9380) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33004(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4855 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33005(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1886 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33006(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6329) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33007(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4680) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33008(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4059) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33009(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 274) / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33010(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9101) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33011(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2188 / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33012(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9199) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33013(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 134) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33014(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1601) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33015(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7760) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33016(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 787) / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33017(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2618) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33018(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3749) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33019(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8308 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33020(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2311) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33021(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2638) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33022(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3177) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33023(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6488) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33024(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3067) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33025(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3378) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33026(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 557) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33027(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2204) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33028(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2367 / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33029(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8246) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33030(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7457) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33031(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5808) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33032(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8675) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33033(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3658) / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33034(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3157) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33035(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5972) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33036(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9511) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33037(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5166) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33038(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 873 / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33039(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6728 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33040(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2539) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33041(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3970) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33042(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3469) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33043(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2444) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33044(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4111) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33045(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2678) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33046(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1681) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33047(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1584) / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33048(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2035) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33049(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8298 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33050(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 469 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33051(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2484) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33052(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2743 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33053(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8494) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33054(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 169 / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33055(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1048) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33056(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1387) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33057(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4626) / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33058(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9821 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33059(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2652) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33060(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1135 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33061(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 438) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33062(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4065) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33063(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4768) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33064(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 579) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33065(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5194) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33066(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7077) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33067(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2468) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33068(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 807) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33069(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6478) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33070(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9657) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33071(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7528) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33072(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7147) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33073(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8882) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33074(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7405 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33075(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2044) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33076(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1295) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33077(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 150) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33078(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5409 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33079(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7968) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33080(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2227) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33081(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9802) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33082(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9701 / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33083(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4980 / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33084(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3111) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33085(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5966) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33086(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9401) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33087(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8488) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33088(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 555) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33089(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1282 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33090(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 749) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33091(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3004) / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33092(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3583 / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33093(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2102) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33094(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1153) / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33095(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3936 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33096(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6611) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33097(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 906) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33098(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6725) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33099(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4500) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33100(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 727) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33101(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2254) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33102(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7273 / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33103(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4184) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33104(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 939) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33105(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6354) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33106(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 973 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33107(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6412) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33108(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8111) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33109(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6406) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33110(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9601) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33111(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4672) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33112(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 723) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33113(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 410) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33114(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6421) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33115(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 852 / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33116(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8007) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33117(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4542) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33118(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4473) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33119(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 840) / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33120(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 795) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33121(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8658) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33122(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5085) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33123(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2636) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33124(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6095 / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33125(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3862) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33126(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3665) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33127(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3232) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33128(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5123) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33129(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7162) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33130(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 581) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33131(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7492) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33132(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5527) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33133(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8686) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33134(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2681 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33135(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8120 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33136(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7659) / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33137(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 130) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33138(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8541) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33139(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 636) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33140(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4431 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33141(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6006) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33142(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1793) / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33143(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5536) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33144(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5811) / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33145(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8634) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33146(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 853) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33147(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6836 / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33148(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6295) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33149(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5358) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33150(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8761) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33151(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2568) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33152(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7611 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33153(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9058) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33154(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3469) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33155(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5180) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33156(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5679) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33157(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7862) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33158(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 785) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33159(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4064) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33160(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1507) / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33161(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8266) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33162(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9669) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33163(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6660) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33164(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2215) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33165(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3614) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33166(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7321) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33167(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7784) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33168(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9035 / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33169(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4722) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33170(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1485) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33171(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7836 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33172(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2639) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33173(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4214) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33174(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5649) / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33175(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2368) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33176(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 931 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33177(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3626) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33178(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1173) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33179(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5684) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33180(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7591) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33181(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 126) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33182(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8121) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33183(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9752) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33184(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8011) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33185(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3666) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33186(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3549) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33187(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2300) / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33188(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9151) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33189(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4246) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33190(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9713) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33191(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2288 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33192(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5491) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33193(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6458) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33194(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2965) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33195(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2420) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33196(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7479) / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33197(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2750 / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33198(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5113) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33199(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 536 / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33200(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2891) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33201(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4338) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33202(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7373) / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33203(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2684) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33204(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8447) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33205(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5110) / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33206(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3665) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33207(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4944) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33208(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1155) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33209(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1658) / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33210(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3509 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33211(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4532) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33212(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8487) / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33213(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4094) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33214(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2777) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33215(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2792) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33216(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1579) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33217(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7954) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33218(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1869) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33219(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2620) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33220(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3951) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33221(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9270 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33222(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6481) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33223(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2544 / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33224(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3843) / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33225(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6506) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33226(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7397) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33227(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4980 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33228(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6055) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33229(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6158) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33230(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4345) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33231(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3464) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33232(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2331 / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33233(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6658) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33234(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5373) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33235(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3292) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33236(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6559 / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33237(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 774) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33238(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9057) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33239(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1008) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33240(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8595) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33241(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9642) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33242(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1941) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33243(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 308) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33244(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9031) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33245(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3086 / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33246(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8137 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33247(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6408) / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33248(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6699) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33249(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3570) / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33250(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1981) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33251(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8204) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33252(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4623) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33253(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2598) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33254(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 545) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33255(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 144 / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33256(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7667 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33257(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8410) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33258(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7845) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33259(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9748) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33260(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9655) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33261(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5550) / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33262(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8489) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33263(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7976 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33264(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6555) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33265(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3650 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33266(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7069) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33267(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6620) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33268(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 415) / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33269(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2102) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33270(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3873) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33271(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1680) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33272(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2403) / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33273(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9722) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33274(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8501) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33275(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5140) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33276(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 839 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33277(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7278) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33278(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9385) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33279(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2344) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33280(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7035) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33281(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3746) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33282(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6333) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33283(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1852 / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33284(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 927) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33285(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4598) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33286(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4785) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33287(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2960) / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33288(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3219) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33289(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2810) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33290(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9845 / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33291(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1924) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33292(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3447) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33293(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3214) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33294(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 793 / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33295(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7096) / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33296(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5451 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33297(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6162 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33298(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4829) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33299(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8476) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33300(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5151 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33301(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 694) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33302(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8177) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33303(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8752) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33304(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1475) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33305(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1978 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33306(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3173) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33307(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6356 / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33308(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1687) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33309(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1198) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33310(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4185) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33311(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3960) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33312(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2347) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33313(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6002) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33314(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4381) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33315(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6028) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33316(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 543) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33317(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1750) / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33318(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3617) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33319(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4944 / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33320(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7571) / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33321(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 170) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33322(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1477) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33323(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9204) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33324(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6871) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33325(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3086) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33326(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1577 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33327(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3576 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33328(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9595 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33329(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9330) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33330(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 733) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33331(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 812) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33332(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6527) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33333(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8854) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33334(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8977) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33335(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3872) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33336(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 931) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33337(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9018 / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33338(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8485) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33339(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5668) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33340(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 919) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33341(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1838) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33342(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1865 / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33343(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8936) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33344(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 379) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33345(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4034) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33346(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4477) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33347(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5820) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33348(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 959 / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33349(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3942 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33350(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9473) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33351(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5312) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33352(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1059) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33353(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4298 / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33354(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1477) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33355(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1780) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33356(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2823) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33357(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3454) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33358(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6345 / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33359(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6376) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33360(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2955) / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33361(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7170) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33362(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1165) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33363(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9020) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33364(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5519) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33365(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2294) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33366(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5889 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33367(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2880) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33368(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3747) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33369(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1386) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33370(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3029) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33371(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5396) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33372(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6743) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33373(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3246) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33374(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2345) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33375(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4680) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33376(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9563) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33377(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8530) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33378(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6573) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33379(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3276) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33380(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4879) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33381(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1766) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33382(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3617 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33383(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3952) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33384(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 243) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33385(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6122) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33386(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6533) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33387(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6932 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33388(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8471) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33389(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7774) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33390(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4969) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33391(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6888) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33392(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7483) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33393(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5282) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33394(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8701) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33395(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 44 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33396(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 207) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33397(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5542) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33398(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5473) / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33399(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6064) / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33400(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4531 / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33401(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2154) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33402(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7941) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33403(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4948 / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33404(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3527 / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33405(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9230) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33406(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7209) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33407(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4808) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33408(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7131) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33409(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 946) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33410(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4925) / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33411(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6588 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33412(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 223) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33413(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6518) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33414(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 737) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33415(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1424) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33416(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8723) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33417(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7210) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33418(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1285) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33419(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5252) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33420(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1735 / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33421(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6558) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33422(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9801) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33423(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8120) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33424(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1227) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33425(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5442) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33426(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 221) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33427(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6972 / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33428(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9295) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33429(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3830) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33430(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6897) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33431(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5200) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33432(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2227) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33433(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5034) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33434(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2309 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33435(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3524) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33436(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7207) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33437(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7950) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33438(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3225) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33439(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5368) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33440(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 187) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33441(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5138) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33442(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 797) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33443(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7388) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33444(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4719) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33445(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3718) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33446(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4353) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33447(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6256) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33448(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9843) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33449(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4362) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33450(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2917) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33451(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6308) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33452(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 215) / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33453(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4670) / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33454(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2969) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33455(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4696) / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33456(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4811) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33457(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3714) / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33458(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2317 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33459(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9036) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33460(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1295) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33461(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3094) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33462(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6273) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33463(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7328) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33464(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5523) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33465(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6266) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33466(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3173 / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33467(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5524) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33468(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2583) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33469(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 30) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33470(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6937) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33471(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4024) / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33472(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7339) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33473(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5730) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33474(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1645 / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33475(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6156 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33476(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4015 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33477(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1478) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33478(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1409 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33479(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7648 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33480(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8579) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33481(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2314) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33482(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1973) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33483(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 276 / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33484(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2263 / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33485(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9438) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33486(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1785) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33487(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 968) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33488(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 363) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33489(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 450) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33490(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5069) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33491(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1612) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33492(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9935 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33493(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2678) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33494(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7729) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33495(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4752) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33496(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 147) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33497(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7322) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33498(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8229) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33499(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3252) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33500(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3319) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33501(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5854) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33502(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1961) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33503(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7352) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33504(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5179) / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33505(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4338 / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33506(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9229 / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33507(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9516) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33508(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6271) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33509(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4022) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33510(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9569) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33511(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5472 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33512(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5059 / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33513(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2922) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33514(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4245) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33515(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9828) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33516(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7799) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33517(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5246) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33518(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5225 / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33519(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2904) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33520(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5291) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33521(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2178 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33522(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2861) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33523(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6220) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33524(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4159) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33525(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8038) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33526(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4225) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33527(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5856) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33528(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 755) / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33529(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7610) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33530(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7717) / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33531(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7988) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33532(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9239) / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33533(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4750) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33534(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4393) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33535(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4360) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33536(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8283) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33537(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1458) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33538(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2317) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33539(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2940) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33540(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4863) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33541(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1686) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33542(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5329) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33543(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7568) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33544(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8339) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33545(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6794) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33546(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6181 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33547(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2020) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33548(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8311) / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33549(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 830) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33550(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7449) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33551(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 792) / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33552(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3099) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33553(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7010) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33554(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9789) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33555(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8636) / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33556(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5423 / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33557(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8038) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33558(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2145) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33559(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6992) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33560(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9859) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33561(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1770 / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33562(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2533) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33563(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1620) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33564(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1735 / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33565(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6622 / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33566(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 105) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33567(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8376) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33568(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7323) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33569(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9170 / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33570(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3165) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33571(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5340) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33572(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2975) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33573(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5510) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33574(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4017) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33575(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9744) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33576(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1811) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33577(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1658) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33578(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6773) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33579(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1812) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33580(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6039) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33581(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 94) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33582(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5097) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33583(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9240) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33584(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2571) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33585(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1938) / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33586(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6141) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33587(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9964) / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33588(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 399) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33589(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2246) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33590(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8593 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33591(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9776) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33592(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8899) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33593(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9674) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33594(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1525) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33595(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8532) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33596(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8359 / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33597(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 318) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33598(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4745) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33599(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1640) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33600(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3659) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33601(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8434) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33602(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9149 / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33603(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9884 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33604(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4415) / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33605(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9942) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33606(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6273) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33607(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8480) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33608(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6723) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33609(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 474) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33610(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8373) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33611(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6660) / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33612(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2903 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33613(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1294) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33614(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6473) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33615(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9880 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33616(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1291) / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33617(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 946) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33618(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3805) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33619(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8268) / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33620(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5567) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33621(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3638) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33622(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7617) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33623(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9200 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33624(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6355) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33625(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3722 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33626(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1493) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33627(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2900) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33628(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3639) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33629(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4446) / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33630(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6441) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33631(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3416 / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33632(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6635) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33633(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1794) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33634(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8429 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33635(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 476 / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33636(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2799) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33637(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2838 / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33638(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2385) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33639(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 928) / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33640(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5139) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33641(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6842) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33642(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5877) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33643(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3812) / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33644(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1575 / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33645(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2446) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33646(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 473) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33647(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8664) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33648(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9419) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33649(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1490) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33650(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1677) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33651(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5052) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33652(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8031) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33653(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1302) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33654(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5873) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33655(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 928 / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33656(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7747 / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33657(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2362) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33658(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1781 / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33659(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1396) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33660(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 151) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33661(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2782) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33662(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 393) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33663(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9992 / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33664(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1691 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33665(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6082) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33666(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8877) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33667(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4460) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33668(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1551) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33669(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8166) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33670(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9841) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33671(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4912) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33672(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9683) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33673(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6890) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33674(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4837) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33675(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3012 / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33676(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8999) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33677(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8622) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33678(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7657) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33679(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 456 / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33680(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5915 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33681(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8018) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33682(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 253) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33683(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7964) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33684(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1999) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33685(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2326) / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33686(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1553) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33687(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5888 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33688(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8339 / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33689(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8458 / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33690(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7797) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33691(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7780) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33692(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4743) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33693(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 750) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33694(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1577) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33695(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1976) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33696(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2251) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33697(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1602) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33698(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7261) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33699(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8844 / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33700(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7423) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33701(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5190) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33702(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8481) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33703(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6224) / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33704(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9203) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33705(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4682) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33706(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6053) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33707(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6500 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33708(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5575) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33709(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9246) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33710(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1065) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33711(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2552 / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33712(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7723) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33713(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1154) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33714(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8925) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33715(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3500) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33716(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9599) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33717(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8022) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33718(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6273 / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33719(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8384) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33720(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2323) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33721(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5514) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33722(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4789) / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33723(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9124) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33724(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3127) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33725(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 830) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33726(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 153) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33727(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6184) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33728(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2427) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33729(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5650) / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33730(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7357) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33731(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5964) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33732(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4271) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33733(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7398) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33734(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3457 / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33735(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8624) / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33736(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7699 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33737(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6810) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33738(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 981) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33739(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6308 / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33740(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3271) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33741(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1614) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33742(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8921 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33743(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1160) / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33744(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5179) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33745(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3106) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33746(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6797) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33747(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4300) / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33748(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5471) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33749(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6886) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33750(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 481) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33751(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 688 / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33752(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9043) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33753(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2266) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33754(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8661) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33755(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4180 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33756(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9879) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33757(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 670) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33758(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 649 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33759(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7272) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33760(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2427) / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33761(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7106) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33762(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4541) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33763(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2412) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33764(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1167) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33765(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3574 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33766(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6049) / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33767(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3840) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33768(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5395) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33769(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7802) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33770(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9029) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33771(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9668) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33772(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5623) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33773(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4670) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33774(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3817) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33775(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2216) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33776(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9307) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33777(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 370) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33778(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9165 / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33779(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9148) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33780(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9471) / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33781(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4342) / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33782(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5345) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33783(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5744) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33784(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9475 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33785(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5386 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33786(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8677) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33787(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6900) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33788(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1143) / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33789(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9566 / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33790(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 73) / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33791(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3400 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33792(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 443) / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33793(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5618) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33794(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 381 / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33795(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5516) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33796(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2399) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33797(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8614) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33798(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3665 / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33799(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2384) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33800(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 371 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33801(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7418) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33802(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2149) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33803(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6308) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33804(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2327) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33805(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7118) / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33806(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 825) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33807(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7864) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33808(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9115) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33809(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5618) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33810(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8333 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33811(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5676) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33812(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3967) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33813(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3814) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33814(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5457) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33815(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4464 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33816(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6227) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33817(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4074) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33818(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1237) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33819(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6436) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33820(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3815) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33821(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6574) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33822(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5209) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33823(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5160) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33824(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5355) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33825(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5938) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33826(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6157) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33827(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4156) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33828(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2063) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33829(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 822 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33830(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9841) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33831(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1920 / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33832(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6931 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33833(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6058) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33834(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2949) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33835(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5748) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33836(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1943) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33837(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2014) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33838(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4793 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33839(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2680 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33840(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9707) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33841(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5810) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33842(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2797) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33843(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4956) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33844(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6543) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33845(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2134) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33846(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9649 / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33847(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5728) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33848(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2467) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33849(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5466) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33850(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8805) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33851(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1732) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33852(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9063 / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33853(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3214) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33854(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5321) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33855(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9352) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33856(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9435 / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33857(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 882) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33858(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4749) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33859(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3356) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33860(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7583) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33861(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1910) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33862(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4241) / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33863(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8896) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33864(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1827 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33865(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1242 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33866(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4693) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33867(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33868(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1895) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33869(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 286 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33870(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7641) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33871(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 152) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33872(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6875) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33873(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4082) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33874(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3469) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33875(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9612) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33876(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7295) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33877(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9542) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33878(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9361) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33879(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1792) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33880(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9475 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33881(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9226 / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33882(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6389) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33883(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8820) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33884(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9623) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33885(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2654) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33886(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4041) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33887(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5208) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33888(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5643) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33889(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2962) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33890(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 637) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33891(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4284 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33892(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8079) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33893(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4294) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33894(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7249 / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33895(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5024) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33896(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6147) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33897(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1130) / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33898(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5893) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33899(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 884) / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33900(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1175) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33901(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1806) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33902(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6473) / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33903(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6200 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33904(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4395 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33905(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3266) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33906(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7453 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33907(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1116) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33908(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8831) / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33909(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6982) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33910(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2977 / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33911(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2880) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33912(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1795) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33913(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8362 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33914(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9653) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33915(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4340) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33916(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4391) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33917(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3230) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33918(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2889) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33919(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3576) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33920(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7627) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33921(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3570) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33922(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9901) / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33923(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6956) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33924(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8703) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33925(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6502) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33926(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8081) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33927(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5392) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33928(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8019) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33929(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6410) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33930(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 309) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33931(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5396) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33932(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2231) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33933(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6206) / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33934(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8169) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33935(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2952 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33936(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2139) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33937(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4258) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33938(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3453) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33939(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6268) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33940(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4383) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33941(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4214) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33942(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6897) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33943(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7184) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33944(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 195 / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33945(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 298) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33946(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2213) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33947(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2020 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33948(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1127) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33949(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7630) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33950(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 457) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33951(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9624) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33952(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2427) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33953(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7570 / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33954(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2925) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33955(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4828) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33956(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6303) / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33957(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 470) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33958(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2081) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33959(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7648) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33960(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9907) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33961(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1114) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33962(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5061) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33963(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3044) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33964(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1783 / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33965(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8286) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33966(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6681 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33967(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9560 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33968(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7963) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33969(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3058) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33970(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7181) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33971(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4236) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33972(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4287) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33973(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8998) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33974(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3649) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33975(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6272) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33976(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5187) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33977(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8506 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33978(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 229 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33979(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8084) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33980(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1047 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33981(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8302 / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33982(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9705) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33983(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 136) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33984(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7771) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33985(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2226) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33986(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1693 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33987(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5612 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33988(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1055) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33989(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8838 / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33990(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2609) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33991(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5520 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33992(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6723) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33993(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9098) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33994(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7109) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33995(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5828 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33996(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33997(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4494 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33998(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8441 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch33999(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2200) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34000(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3115 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34001(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1026 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34002(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3245) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34003(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9516 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34004(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4095) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34005(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7910) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34006(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4593) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34007(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6976) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34008(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1619) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34009(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6282) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34010(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5925) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34011(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1252) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34012(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7751 / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34013(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9342) / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34014(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1481) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34015(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1624) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34016(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9371) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34017(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8274) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34018(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9789) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34019(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2348) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34020(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2943) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34021(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3062) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34022(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9969) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34023(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 704) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34024(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2307 / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34025(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9450) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34026(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6773) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34027(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 132) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34028(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4055) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34029(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1038) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34030(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4249 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34031(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1368) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34032(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6827) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34033(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4626) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34034(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3261) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34035(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8156 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34036(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4575) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34037(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5526) / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34038(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9105 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34039(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6800 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34040(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6787) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34041(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4858) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34042(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8661) / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34043(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2740 / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34044(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7479) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34045(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5422) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34046(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6409 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34047(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2216 / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34048(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1739) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34049(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8034) / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34050(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 509) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34051(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7740 / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34052(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7167 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34053(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7190) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34054(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9777) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34055(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2864) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34056(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 243 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34057(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6490 / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34058(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2325) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34059(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5652) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34060(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4535 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34061(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1182) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34062(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8201) / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34063(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6472) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34064(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4427) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34065(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3794 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34066(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5037 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34067(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7756) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34068(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9007) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34069(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2534) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34070(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 801) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34071(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3920) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34072(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1507) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34073(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3402 / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34074(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6565) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34075(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6260) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34076(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1559 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34077(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2862) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34078(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9481) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34079(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4360) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34080(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1963 / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34081(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5410) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34082(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7933) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34083(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2524 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34084(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4143) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34085(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2198) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34086(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6481) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34087(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9632) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34088(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1155 / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34089(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5178) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34090(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7285) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34091(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6468) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34092(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8215) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34093(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7950) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34094(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7945 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34095(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6648 / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34096(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1931) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34097(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7346 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34098(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6093) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34099(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1244 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34100(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5887) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34101(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3030) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34102(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1313) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34103(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7184) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34104(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9859) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34105(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 906 / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34106(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7605) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34107(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5316) / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34108(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6663) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34109(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9630 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34110(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8169) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34111(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7528) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34112(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5931) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34113(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3186) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34114(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1261) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34115(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8988) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34116(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1391 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34117(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8950 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34118(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7953) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34119(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2016) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34120(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34121(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5706 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34122(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 421) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34123(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1860) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34124(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6135 / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34125(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6830) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34126(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7129) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34127(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5352) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34128(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3339 / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34129(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1090 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34130(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2845) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34131(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1212) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34132(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6223) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34133(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9110) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34134(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3809) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34135(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3408) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34136(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9443) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34137(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7002) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34138(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3109) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34139(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5908 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34140(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3735) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34141(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6974 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34142(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5129) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34143(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2808) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34144(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4811) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34145(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1138) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34146(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 477 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34147(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5564) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34148(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9759 / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34149(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2534) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34150(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 897 / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34151(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1696 / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34152(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1491 / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34153(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5386) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34154(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6565 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34155(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3604) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34156(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8199) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34157(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2254) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34158(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5657) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34159(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7656) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34160(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6043 / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34161(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7010) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34162(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6013) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34163(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8284) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34164(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1647) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34165(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7094) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34166(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6769 / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34167(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7376) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34168(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 307) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34169(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9258 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34170(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4245) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34171(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9236 / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34172(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5287 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34173(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9678) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34174(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7385) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34175(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8312) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34176(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5867) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34177(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2514 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34178(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7981) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34179(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4124) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34180(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7199 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34181(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8742 / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34182(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2737) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34183(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2912) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34184(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4659) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34185(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 282) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34186(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7685) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34187(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 564 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34188(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7767) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34189(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6526) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34190(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4025) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34191(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8360) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34192(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 827 / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34193(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5970) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34194(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2509 / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34195(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7340 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34196(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2783) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34197(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3190) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34198(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 209) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34199(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4544) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34200(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4131) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34201(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2362) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34202(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8245) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34203(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6292) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34204(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9991 / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34205(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 398 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34206(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4441 / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34207(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3768) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34208(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7051) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34209(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4850) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34210(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2365) / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34211(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 796 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34212(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9583) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34213(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8662) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34214(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9729 / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34215(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8688 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34216(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2883) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34217(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 874) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34218(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4517 / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34219(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6804) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34220(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2471) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34221(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 894) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34222(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7097) / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34223(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3880) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34224(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3755) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34225(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8530) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34226(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4365) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34227(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1292) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34228(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1695) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34229(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 534 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34230(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5681 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34231(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3744 / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34232(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7747) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34233(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4346 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34234(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2181) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34235(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7860) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34236(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2679) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34237(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8846) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34238(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2873 / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34239(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5928) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34240(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7003) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34241(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4562) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34242(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6525) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34243(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2444) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34244(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5295) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34245(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7606) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34246(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8849) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34247(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1904) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34248(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1987 / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34249(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3690 / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34250(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4933) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34251(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4292) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34252(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8807) / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34253(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4478) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34254(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2217) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34255(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9544) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34256(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2395) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34257(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8722) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34258(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1693) / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34259(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 12 / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34260(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9439 / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34261(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4854 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34262(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4641) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34263(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3664 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34264(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1507) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34265(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5770) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34266(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1893) / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34267(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9924) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34268(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5159 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34269(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6382) / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34270(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7145) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34271(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5864) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34272(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2347 / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34273(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2354) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34274(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 365) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34275(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7484) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34276(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5231 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34277(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8886) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34278(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1313) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34279(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1520) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34280(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6723 / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34281(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6970) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34282(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 165) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34283(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3972) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34284(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6727) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34285(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8046) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34286(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6505) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34287(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5816) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34288(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4187) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34289(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9458) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34290(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2429 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch34291(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1404) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
