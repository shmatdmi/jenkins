function calculateBatch25723(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1380) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25724(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3655) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25725(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6942 / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25726(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6169) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25727(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7144 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25728(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 491) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25729(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2946) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25730(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1965) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25731(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1852) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25732(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3295) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25733(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5926) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25734(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8273) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25735(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 560) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25736(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8083 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25737(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1722) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25738(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3541 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25739(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6788) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25740(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7975) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25741(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5678) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25742(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4953) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25743(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8840) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25744(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2971) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25745(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5794) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25746(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8045) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25747(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2812) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25748(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4351) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25749(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9030) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25750(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5441 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25751(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2928 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25752(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5315) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25753(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 122) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25754(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7365) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25755(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9684) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25756(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4823) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25757(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 270) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25758(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6825) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25759(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9784 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25760(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1787) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25761(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4114) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25762(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 621) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25763(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7708) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25764(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5887) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25765(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1670 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25766(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8641) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25767(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9504) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25768(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3411) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25769(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9178) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25770(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 885) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25771(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2548) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25772(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1255) / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25773(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7854) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25774(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5881 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25775(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7704) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25776(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7355) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25777(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1106) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25778(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4909) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25779(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7196) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25780(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2191) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25781(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8518) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25782(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4241) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25783(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5312 / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25784(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2163) / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25785(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6778 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25786(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4533) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25787(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8644) / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25788(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7767) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25789(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4910) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25790(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3225) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25791(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5512) / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25792(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 459) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25793(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 34) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25794(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2733) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25795(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6044) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25796(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1519 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25797(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2262) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25798(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6897) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25799(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9984) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25800(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 499) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25801(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4010) / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25802(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5941) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25803(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5716) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25804(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9095) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25805(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7310) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25806(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4121 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25807(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8520 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25808(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 603) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25809(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5090) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25810(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1821) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25811(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1164) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25812(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3119) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25813(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7174) / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25814(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5889 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25815(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7936) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25816(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9987) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25817(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2506 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25818(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4389 / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25819(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9684) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25820(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7975 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25821(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5774) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25822(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3513 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25823(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8136) / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25824(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4923) / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25825(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1442 / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25826(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9181) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25827(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5308) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25828(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7471) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25829(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3750) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25830(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3345 / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25831(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3696 / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25832(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5891) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25833(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5306) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25834(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3621) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25835(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2676) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25836(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3239) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25837(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4846) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25838(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 473) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25839(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1784) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25840(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1947 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25841(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6098) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25842(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7693) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25843(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3468) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25844(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7903) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25845(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4982) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25846(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7873) / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25847(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8304) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25848(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 675) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25849(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 426) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25850(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8997) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25851(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8612 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25852(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7095) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25853(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9422) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25854(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5609) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25855(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8488) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25856(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6987) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25857(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 658) / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25858(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3261) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25859(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2796) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25860(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1647) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25861(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 998) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25862(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 897) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25863(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3008) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25864(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3171 / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25865(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2794) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25866(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4901) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25867(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3124) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25868(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6999) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25869(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6430) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25870(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8217) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25871(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9608) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25872(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4011) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25873(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6770) / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25874(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3037 / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25875(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3596) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25876(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2527) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25877(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2630) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25878(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2993) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25879(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1888) / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25880(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5859) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25881(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2410) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25882(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3781 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25883(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4548) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25884(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1047) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25885(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2174) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25886(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7209) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25887(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9016 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25888(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6443) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25889(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1586 / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25890(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1757) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25891(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1948 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25892(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6351) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25893(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4166) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25894(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6705) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25895(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5552) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25896(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 259) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25897(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3322) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25898(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7893) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25899(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1140) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25900(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9847) / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25901(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5086) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25902(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1225) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25903(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1128) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25904(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5515 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25905(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8626) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25906(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2669) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25907(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5292 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25908(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2783) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25909(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1510) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25910(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 993) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25911(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 240 / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25912(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8803) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25913(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 154) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25914(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9413) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25915(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5588 / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25916(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9207) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25917(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7406 / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25918(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5785) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25919(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6488) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25920(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6475) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25921(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9714) / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25922(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8461 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25923(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5052) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25924(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9919) / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25925(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2230) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25926(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1345) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25927(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2336) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25928(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7523 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25929(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9786) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25930(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9477) / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25931(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6004) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25932(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7415) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25933(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3598) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25934(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6921) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25935(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7096) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25936(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7755) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25937(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2066) / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25938(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3005) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25939(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3036) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25940(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9679) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25941(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9126) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25942(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6929 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25943(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4768 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25944(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5219) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25945(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3290) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25946(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1813 / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25947(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 436) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25948(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5223) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25949(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8254) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25950(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3993) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25951(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1992 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25952(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 955 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25953(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2114) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25954(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8765) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25955(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 540 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25956(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5087) / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25957(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7574) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25958(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3409) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25959(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9632 / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25960(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1555 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25961(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2202 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25962(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6373) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25963(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6788) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25964(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5015) / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25965(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1806) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25966(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8729) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25967(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5288) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25968(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 827) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25969(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4482) / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25970(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2061) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25971(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 156) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25972(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2143) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25973(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3686 / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25974(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7393) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25975(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8368) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25976(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7043) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25977(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1274 / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25978(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7557) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25979(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2996 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25980(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8903) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25981(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7614) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25982(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8857) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25983(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6344) / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25984(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7147 / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25985(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2034) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25986(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5069) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25987(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 284) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25988(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5215) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25989(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 582) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25990(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1137) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25991(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7088) / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25992(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6803) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25993(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3930 / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25994(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5957) / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25995(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5060) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25996(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3303) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25997(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6606 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25998(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9033) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch25999(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7800) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26000(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2811) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26001(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6738) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26002(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7565 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26003(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1532) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26004(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8911) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26005(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2214) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26006(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2401) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26007(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8384) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26008(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4067) / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26009(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9610 / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26010(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1173) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26011(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6148 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26012(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6215) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26013(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2734 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26014(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7177) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26015(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6568) / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26016(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 299) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26017(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7010) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26018(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3261 / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26019(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 412 / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26020(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 767) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26021(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 454 / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26022(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9969) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26023(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5024) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26024(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6643 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26025(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5450) / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26026(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6261) / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26027(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7588 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26028(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9911 / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26029(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1950) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26030(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5401) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26031(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1048) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26032(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2475) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26033(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3986) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26034(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8029) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26035(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 76 / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26036(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1231) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26037(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7030) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26038(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2689) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26039(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9056) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26040(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5011) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26041(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 922) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26042(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5141 / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26043(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8788 / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26044(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 103) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26045(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6030) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26046(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 937) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26047(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2120) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26048(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9051 / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26049(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6162) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26050(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8941) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26051(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7788) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26052(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2831) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26053(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7094) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26054(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7697) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26055(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9024) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26056(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4195) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26057(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 586) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26058(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5157) / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26059(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 932) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26060(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1335) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26061(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4254) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26062(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2473) / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26063(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3064) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26064(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4683) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26065(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2962 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26066(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4381 / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26067(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5660) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26068(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 975) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26069(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9270 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26070(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5937) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26071(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9072) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26072(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1043 / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26073(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5770) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26074(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4485) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26075(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4196) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26076(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1559) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26077(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8862) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26078(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6489) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26079(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1368) / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26080(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5435) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26081(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7490 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26082(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6605) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26083(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 828) / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26084(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5007) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26085(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6518) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26086(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2017) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26087(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8048) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26088(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6915 / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26089(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8394) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26090(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6581) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26091(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4148) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26092(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7527) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26093(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6990) / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26094(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2777) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26095(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4312) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26096(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9579 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26097(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1986) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26098(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6445) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26099(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6188) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26100(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4415 / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26101(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3478) / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26102(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9729) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26103(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5904) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26104(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2259) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26105(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2650) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26106(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 293 / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26107(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 852) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26108(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1255 / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26109(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7758) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26110(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8073 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26111(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7000) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26112(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9467) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26113(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 578 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26114(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 461) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26115(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8684) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26116(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 703) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26117(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2742) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26118(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 273) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26119(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6320 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26120(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6595) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26121(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7754) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26122(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4309 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26123(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6084) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26124(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5415) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26125(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 686) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26126(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7801) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26127(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8760) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26128(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6107 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26129(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2850) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26130(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8349) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26131(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3820) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26132(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3855) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26133(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2198) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26134(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8593 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26135(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2288 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26136(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1203 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26137(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5290) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26138(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 789) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26139(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4324) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26140(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 615) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26141(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3598) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26142(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1593) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26143(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4136) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26144(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1851) / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26145(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3890) / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26146(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5501) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26147(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4764) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26148(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8543) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26149(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5894 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26150(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2417) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26151(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1440 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26152(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 179) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26153(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8186) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26154(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 885) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26155(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8084 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26156(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2679) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26157(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5630) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26158(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6921) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26159(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2808 / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26160(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3083) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26161(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9746) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26162(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3117) / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26163(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4156 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26164(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3295 / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26165(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6790) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26166(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7777) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26167(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1632 / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26168(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2051) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26169(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2650 / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26170(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5669) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26171(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8084 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26172(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2631) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26173(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9726) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26174(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5433) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26175(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1400) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26176(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9387) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26177(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 178) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26178(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1837) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26179(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5916 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26180(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5071 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26181(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4918) / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26182(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9937) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26183(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8976) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26184(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 835) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26185(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4442) / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26186(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 581) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26187(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6692) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26188(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1271) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26189(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9166) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26190(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6585) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26191(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7176 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26192(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3531) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26193(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4930 / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26194(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 781) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26195(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8940) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26196(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4655) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26197(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2022) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26198(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3249) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26199(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8016) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26200(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1427) / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26201(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8922) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26202(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6357) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26203(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5396) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26204(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1863) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26205(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3838) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26206(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5865) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26207(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2552) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26208(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6859) / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26209(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8370 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26210(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3069) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26211(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2428) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26212(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6639) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26213(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8646) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26214(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3153) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26215(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2464 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26216(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4179) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26217(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6506) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26218(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1845 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26219(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8244) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26220(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2007) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26221(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2990 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26222(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5721 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26223(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1496) / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26224(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3051 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26225(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3058) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26226(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 269 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26227(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1468) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26228(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 479) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26229(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3366) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26230(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7921 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26231(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3488) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26232(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7587) / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26233(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 826) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26234(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5749) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26235(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2020 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26236(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9031) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26237(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3390) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26238(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5417) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26239(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4856 / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26240(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9739) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26241(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7090) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26242(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2509) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26243(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1548) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26244(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4815) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26245(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5542) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26246(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4993) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26247(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1520 / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26248(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2867 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26249(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9594) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26250(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7557) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26251(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8868) / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26252(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1863 / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26253(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6670) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26254(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3033 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26255(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7832 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26256(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6043 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26257(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2258) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26258(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7517 / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26259(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5772) / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26260(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 415 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26261(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6998) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26262(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4609 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26263(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8064) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26264(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8531) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26265(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1130) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26266(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3877) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26267(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 804 / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26268(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3719) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26269(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2894) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26270(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9913) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26271(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 712) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26272(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6891) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26273(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 322) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26274(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6957) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26275(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8556) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26276(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3679 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26277(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1254) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26278(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8033) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26279(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5616) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26280(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8483) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26281(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4154) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26282(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6661) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26283(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5300) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26284(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6679) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26285(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8718 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26286(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4297) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26287(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4456 / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26288(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6779) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26289(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4946) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26290(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7357) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26291(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 140) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26292(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6623) / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26293(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5206) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26294(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5777) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26295(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7840 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26296(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1187 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26297(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7018) / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26298(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9541) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26299(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5204 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26300(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4375) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26301(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2030) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26302(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6841) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26303(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8728) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26304(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7867) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26305(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9858) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26306(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5629 / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26307(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 284 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26308(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7935) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26309(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8358) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26310(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 161 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26311(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 304) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26312(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7763) / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26313(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1274) / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26314(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3349) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26315(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5956) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26316(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3863) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26317(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2814 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26318(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7769 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26319(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2072) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26320(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3739) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26321(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2418 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26322(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6221) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26323(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 892) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26324(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9183) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26325(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9094) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26326(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1905 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26327(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8768) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26328(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 339) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26329(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9018) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26330(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5973) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26331(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5764) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26332(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1015) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26333(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6718 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26334(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8873) / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26335(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7240) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26336(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5611 / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26337(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8258) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26338(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3933 / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26339(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7004) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26340(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3983 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26341(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4726) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26342(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5393 / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26343(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9104 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26344(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9075) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26345(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9162) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26346(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9765) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26347(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4452) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26348(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9687) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26349(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6990) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26350(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1481) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26351(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7592) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26352(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 683) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26353(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7554) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26354(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 253) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26355(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8604) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26356(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 687) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26357(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5062 / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26358(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6897) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26359(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5584) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26360(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9699) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26361(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7482 / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26362(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5173) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26363(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8228) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26364(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7111) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26365(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 750) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26366(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5753) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26367(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6200) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26368(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1051) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26369(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9666) / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26370(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4285) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26371(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7836) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26372(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4255 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26373(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4342) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26374(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1985) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26375(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6208) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26376(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7827) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26377(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2074 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26378(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 597) / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26379(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9604) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26380(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3879) / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26381(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9038) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26382(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3241) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26383(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 360 / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26384(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2059) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26385(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2114) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26386(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1789 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26387(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9996 / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26388(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8943) / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26389(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5622) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26390(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 785) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26391(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8288) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26392(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 19) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26393(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3402 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26394(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1685) / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26395(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 20 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26396(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3111) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26397(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2270) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26398(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9705) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26399(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5288) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26400(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8507) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26401(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2514) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26402(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7997) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26403(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 748) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26404(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5583) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26405(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4598) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26406(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 801) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26407(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1072) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26408(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6467) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26409(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8682) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26410(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6597) / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26411(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2724) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26412(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3143) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26413(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1102) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26414(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3337) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26415(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1336 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26416(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5707) / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26417(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2146 / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26418(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4765) / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26419(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5228 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26420(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4271) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26421(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3990) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26422(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5137) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26423(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4848 / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26424(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9091) / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26425(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3002) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26426(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8005) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26427(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7284) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26428(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7511) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26429(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9182) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26430(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7321) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26431(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 392) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26432(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2987) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26433(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1410) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26434(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 685 / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26435(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9852) / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26436(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8127) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26437(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 886) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26438(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4241) / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26439(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9232 / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26440(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7187 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26441(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3706) / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26442(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8357) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26443(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9508) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26444(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4935) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26445(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 494) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26446(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1833 / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26447(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3096) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26448(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7451 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26449(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9874) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26450(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2829) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26451(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6012) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26452(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9503) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26453(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2198) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26454(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6833) / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26455(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3904) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26456(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1747) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26457(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7738) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26458(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7285) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26459(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5140 / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26460(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1191) / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26461(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3742) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26462(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5785 / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26463(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7128) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26464(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 187) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26465(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5250) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26466(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2269) / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26467(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5404 / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26468(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6447) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26469(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2822) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26470(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 833) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26471(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8784) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26472(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1107) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26473(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4394) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26474(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2533 / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26475(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6260) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26476(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6391) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26477(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8878) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26478(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3161 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26479(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5240) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26480(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1915) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26481(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7218) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26482(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5821) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26483(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 204) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26484(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5391) / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26485(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2982) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26486(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6993) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26487(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4768) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26488(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7155) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26489(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8890) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26490(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2517 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26491(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3908) / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26492(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 375 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26493(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6078 / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26494(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1241) / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26495(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8136 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26496(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9195) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26497(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4514 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26498(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1565) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26499(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1100) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26500(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5727 / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26501(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2614) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26502(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2529) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26503(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3904) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26504(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1795) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26505(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7818 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26506(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8325) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26507(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6372 / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26508(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9991) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26509(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7678) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26510(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6937) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26511(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4392) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26512(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6299 / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26513(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4162) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26514(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7885) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26515(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6396) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26516(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2495) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26517(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2486) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26518(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4753) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26519(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7424) / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26520(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6931 / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26521(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3786) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26522(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5461) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26523(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9108 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26524(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 967) / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26525(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2558) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26526(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7721) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26527(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2264) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26528(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2491) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26529(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5858) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26530(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4397) / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26531(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7596) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26532(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 959 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26533(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8582) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26534(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7409) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26535(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4032) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26536(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7155) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26537(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4394) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26538(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7477) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26539(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8436) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26540(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7895) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26541(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2670) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26542(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5257) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26543(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6088) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26544(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6603) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26545(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3090) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26546(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7469) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26547(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7436) / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26548(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6591) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26549(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4854 / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26550(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 785) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26551(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7120) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26552(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4323) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26553(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9578 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26554(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5013) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26555(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6052 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26556(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9623) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26557(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4718 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26558(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6329) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26559(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 792) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26560(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5131 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26561(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 226 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26562(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2781) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26563(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3580) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26564(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5055) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26565(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7862) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26566(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4273) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26567(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6576) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26568(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2131) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26569(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9770) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26570(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3205) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26571(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8132) / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26572(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5719) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26573(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2094 / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26574(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4585) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26575(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5592) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26576(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4107) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26577(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9858) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26578(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7325) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26579(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2316) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26580(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1375) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26581(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5750) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26582(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3777) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26583(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5184 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26584(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4211 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26585(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1354 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26586(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6133 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26587(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9844) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26588(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7271 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26589(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1150) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26590(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 649) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26591(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3912) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26592(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6379 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26593(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 146) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26594(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1149) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26595(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6588) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26596(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 735) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26597(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5590) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26598(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 753) / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26599(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7728) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26600(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6003) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26601(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2122) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26602(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 453 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26603(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1748) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26604(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 647) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26605(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1246 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26606(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6569) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26607(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9784 / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26608(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6187 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26609(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1906) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26610(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3693) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26611(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6172 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26612(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4943) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26613(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1542) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26614(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1249) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26615(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5504) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26616(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6627) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26617(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6730 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26618(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6325) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26619(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3492) / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26620(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 999) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26621(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 206 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26622(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1337 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26623(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4248) / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26624(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2667) / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26625(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7026 / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26626(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7421) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26627(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3004) / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26628(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5935) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26629(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 310) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26630(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6017) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26631(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8128) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26632(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5091 / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26633(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2154) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26634(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5637) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26635(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7252) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26636(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8727) / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26637(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5182) / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26638(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9929 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26639(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9864) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26640(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 907) / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26641(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 962) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26642(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7933 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26643(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7580) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26644(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1423 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26645(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9302) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26646(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9553) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26647(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5344) / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26648(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5939 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26649(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1258 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26650(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1045) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26651(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9796) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26652(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9463 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26653(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7294) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26654(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8825) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26655(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7928) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26656(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4635) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26657(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3858) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26658(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6525) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26659(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5356) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26660(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3807) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26661(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6678) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26662(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9137 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26663(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5312) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26664(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5459) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26665(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6618) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26666(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2309) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26667(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 516) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26668(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2167) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26669(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3310 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26670(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3161) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26671(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6760 / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26672(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1611) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26673(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7634) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26674(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4893) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26675(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6668 / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26676(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9343) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26677(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9510 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26678(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3057 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26679(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9936) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26680(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 851 / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26681(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5722) / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26682(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9109 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26683(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5940) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26684(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 183 / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26685(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4878) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26686(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8729) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26687(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6216) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26688(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5499) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26689(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2514) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26690(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4989) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26691(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5020) / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26692(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2719 / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26693(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7350) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26694(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8833) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26695(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1264) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26696(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7507) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26697(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2090) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26698(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 85) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26699(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2612) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26700(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2039) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26701(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4798) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26702(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7241) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26703(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7608 / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26704(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5851) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26705(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1410) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26706(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6429) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26707(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9708) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26708(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2447) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26709(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1462) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26710(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7665) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26711(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5184) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26712(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4403 / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26713(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8842) / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26714(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6469) / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26715(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2420) / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26716(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1431) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26717(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2478 / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26718(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1033) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26719(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6584) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26720(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7275) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26721(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9154 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26722(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3645) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26723(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6812) / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26724(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 847) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26725(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6502) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26726(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1841) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26727(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4048) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26728(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5971) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26729(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4970) / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26730(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8421 / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26731(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8996 / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26732(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6391) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26733(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3982) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26734(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2921) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26735(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6568) / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26736(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5643) / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26737(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6066) / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26738(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5997) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26739(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9116) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26740(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5103) / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26741(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2454) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26742(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7297 / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26743(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7664) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26744(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9379) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26745(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4570 / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26746(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7845) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26747(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4116) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26748(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3863) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26749(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4782 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26750(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 905) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26751(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8936 / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26752(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4555) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26753(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6114) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26754(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2221) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26755(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7100) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26756(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1583) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26757(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 902) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26758(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1025 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26759(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5104) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26760(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2627) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26761(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 410) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26762(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 133 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26763(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 324) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26764(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8615) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26765(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8734) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26766(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8025) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26767(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 232) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26768(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2619) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26769(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4258) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26770(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8653 / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26771(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6156) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26772(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8783) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26773(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 486 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26774(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 113) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26775(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9216) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26776(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8307) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26777(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9386) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26778(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7797) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26779(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3812) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26780(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8887 / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26781(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5422) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26782(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7881) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26783(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9384) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26784(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 731) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26785(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 18) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26786(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 157) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26787(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2988) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26788(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3535) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26789(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1542) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26790(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5377) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26791(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5728) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26792(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8995) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26793(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 682) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26794(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5989) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26795(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2452) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26796(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1783) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26797(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2910) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26798(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5561 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26799(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8696) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26800(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2875) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26801(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7522) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26802(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3757) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26803(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2828) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26804(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 175) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26805(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5078) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26806(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2289) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26807(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5056) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26808(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2643) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26809(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 410) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26810(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1541 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26811(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1380) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26812(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4071) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26813(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3198) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26814(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6681) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26815(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1064) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26816(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9883) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26817(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9074) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26818(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 381) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26819(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5836) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26820(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 527) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26821(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7414) / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26822(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7313) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26823(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8704 / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26824(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 931) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26825(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 586) / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26826(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6597) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26827(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8324) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26828(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7831 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26829(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1198) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26830(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2905 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26831(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1784 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26832(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6715) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26833(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4386) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26834(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2269) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26835(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8092) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26836(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1183) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26837(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1046) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26838(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8833) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26839(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1072 / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26840(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3587) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26841(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1882) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26842(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2245) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26843(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1892) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26844(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3959) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26845(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3966) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26846(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9097) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26847(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9544) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26848(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8667) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26849(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7666) / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26850(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2829) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26851(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7740) / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26852(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3487) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26853(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5510) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26854(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8081) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26855(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3968) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26856(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1331) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26857(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3674) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26858(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1333 / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26859(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8788) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26860(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6743) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26861(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1566) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26862(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5321) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26863(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3640) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26864(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9723) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26865(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6850) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26866(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9453) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26867(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1644) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26868(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6223) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26869(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4726) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26870(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5473) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26871(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8416) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26872(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9379) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26873(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6794) / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26874(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8325) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26875(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 212) / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26876(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3847) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26877(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 638) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26878(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9401) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26879(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1192) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26880(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 651) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26881(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7170) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26882(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4445) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26883(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9644 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26884(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9375) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26885(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9750 / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26886(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6945) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26887(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2944) / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26888(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4723) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26889(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5210 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26890(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9413) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26891(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9076) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26892(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 887 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26893(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3630) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26894(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9737) / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26895(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5432) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26896(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 875 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26897(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1202) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26898(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9469) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26899(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2028) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26900(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4927 / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26901(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7750) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26902(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9473) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26903(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8912 / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26904(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5299) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26905(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2554) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26906(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1557) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26907(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 996) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26908(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6007) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26909(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 478) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26910(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1641) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26911(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 216 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26912(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6571 / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26913(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2434) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26914(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8365) / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26915(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4044 / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26916(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4143) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26917(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3942) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26918(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7409) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26919(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4208 / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26920(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8083) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26921(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3802) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26922(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 709) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26923(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9620) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26924(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 679) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26925(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1358) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26926(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8265) / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26927(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7240) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26928(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9835 / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26929(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5314) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26930(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3485) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26931(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1228) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26932(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2143) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26933(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7862) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26934(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8817) / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26935(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5056) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26936(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 963 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26937(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9914) / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26938(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3557 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26939(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9508) / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26940(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6167) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26941(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8622) / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26942(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9641) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26943(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7032) / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26944(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5963) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26945(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8002) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26946(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9325) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26947(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6876) / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26948(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2479) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26949(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 710) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26950(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3697 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26951(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5120) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26952(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2723) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26953(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5994) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26954(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 341 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26955(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8756) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26956(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6215) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26957(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1182 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26958(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2793 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26959(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6168) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26960(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4251) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26961(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5938 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26962(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1565) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26963(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2780) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26964(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2527) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26965(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8918 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26966(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7617) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26967(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 16 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26968(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3027 / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26969(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9450) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26970(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9301) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26971(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5396) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26972(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1623) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26973(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9150) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26974(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4297 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26975(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6376 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26976(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9051) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26977(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1890) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26978(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4477) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26979(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 220) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26980(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8063 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26981(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8790) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26982(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 753) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26983(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3712 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26984(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6995) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26985(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5450) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26986(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6789) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26987(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9204) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26988(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5639) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26989(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1998) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26990(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4985) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26991(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6344) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26992(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 571) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26993(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1410) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26994(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 781) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26995(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6364) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26996(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5951) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26997(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2774) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26998(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6113) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch26999(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4928) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27000(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7891 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27001(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9674) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27002(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9013) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27003(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 804) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27004(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5831) / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27005(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1310) / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27006(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1689) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27007(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5416) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27008(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6747) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27009(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3698) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27010(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4461 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27011(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9596) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27012(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3311) / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27013(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4918) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27014(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7761) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27015(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5168) / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27016(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6291) / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27017(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9178) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27018(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8373) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27019(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8884) / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27020(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1367) / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27021(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4350) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27022(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3577) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27023(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3512) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27024(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 523) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27025(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8946) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27026(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7101 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27027(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7804) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27028(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2911) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27029(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2806) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27030(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7969 / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27031(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1600) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27032(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 883) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27033(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9738) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27034(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3573 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27035(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5780 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27036(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1111) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27037(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8702) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27038(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4969) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27039(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4824) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27040(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7947) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27041(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7314) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27042(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4221) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27043(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 188) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27044(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5039) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27045(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9238) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27046(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1921) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27047(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8864 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27048(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7635 / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27049(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6714) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27050(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4069) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27051(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5508) / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27052(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7383) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27053(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8542) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27054(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2489) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27055(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7736) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27056(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9227 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27057(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2754) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27058(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 797) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27059(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1772) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27060(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5599) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27061(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4982 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27062(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 273) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27063(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7104) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27064(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9779) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27065(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5914) / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27066(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6405) / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27067(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4756 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27068(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4055) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27069(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1982 / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27070(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9769) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27071(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 408) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27072(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7643 / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27073(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2802 / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27074(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3005) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27075(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9804) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27076(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5279 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27077(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 710) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27078(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9265) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27079(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6736 / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27080(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 499) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27081(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5530 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27082(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6213) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27083(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1988 / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27084(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1127) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27085(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4638) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27086(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2713 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27087(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6104) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27088(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5195) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27089(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 514) / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27090(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3741) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27091(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3676) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27092(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9535) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27093(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4086) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27094(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4353) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27095(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1888) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27096(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9395) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27097(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5114) / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27098(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1589) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27099(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7364) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27100(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2007) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27101(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4270) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27102(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1497) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27103(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4184) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27104(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1515) / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27105(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9922) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27106(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1661) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27107(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3212) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27108(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1279) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27109(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8998 / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27110(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9249) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27111(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8688) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27112(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5987 / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27113(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5626) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27114(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6981) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27115(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1028) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27116(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8903 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27117(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9758) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27118(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5017) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27119(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7320 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27120(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4923) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27121(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4194) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27122(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9405 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27123(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5884) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27124(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2751) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27125(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3718) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27126(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6849) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27127(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9776) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27128(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6179) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27129(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2186) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27130(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1157) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27131(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5732) / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27132(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9287 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27133(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5742) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27134(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9929 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27135(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7896) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27136(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5931) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27137(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6498) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27138(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5341 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27139(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5916) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27140(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5503) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27141(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1766) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27142(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7457) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27143(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8000) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27144(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7651) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27145(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7642) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27146(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1909) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27147(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 532) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27148(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3991) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27149(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3486) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch27150(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5353) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
