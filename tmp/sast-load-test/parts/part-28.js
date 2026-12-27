function calculateBatch38576(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 219) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38577(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1218) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38578(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1725) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38579(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6988) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38580(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2303 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38581(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3302) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38582(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9441) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38583(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3312 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38584(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8675 / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38585(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3850) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38586(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4469) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38587(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 196) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38588(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 903) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38589(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4574) / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38590(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4777) / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38591(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9240) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38592(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1803) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38593(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9634) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38594(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5469 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38595(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3660 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38596(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2511) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38597(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9686) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38598(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9665 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38599(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7136) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38600(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1027) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38601(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2234) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38602(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9221) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38603(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4692) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38604(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5927) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38605(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 542) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38606(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3849) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38607(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7960 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38608(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3211) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38609(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3250 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38610(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5197) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38611(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7884) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38612(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5007) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38613(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3046) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38614(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7281) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38615(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9536) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38616(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2563) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38617(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3450) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38618(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6485) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38619(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9828) / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38620(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9111) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38621(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8110 / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38622(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8569) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38623(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2872 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38624(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8427 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38625(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3170) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38626(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5773 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38627(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7468) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38628(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6991 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38629(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1574) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38630(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2145) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38631(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7264) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38632(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 803) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38633(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9178) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38634(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4085) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38635(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 84 / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38636(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7079) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38637(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8702) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38638(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 329) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38639(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2808) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38640(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8235) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38641(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7746) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38642(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2269) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38643(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5980) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38644(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6879) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38645(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7846) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38646(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3297) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38647(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 64 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38648(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5059) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38649(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3370 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38650(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6053 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38651(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2548) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38652(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 647) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38653(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7614) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38654(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 169) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38655(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1720 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38656(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4795) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38657(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7218) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38658(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9261) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38659(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8332) / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38660(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3215) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38661(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2390) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38662(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9889) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38663(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4112) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38664(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3715) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38665(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2298) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38666(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 853) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38667(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6020 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38668(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3175) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38669(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4062) / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38670(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7817) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38671(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9672) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38672(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9739) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38673(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1874) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38674(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7981) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38675(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7996 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38676(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3023) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38677(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5622 / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38678(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7521) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38679(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4896) / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38680(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4211) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38681(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4602) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38682(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 421) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38683(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9300) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38684(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5959 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38685(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6638) / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38686(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1801) / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38687(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2760 / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38688(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7931) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38689(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7506) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38690(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4541 / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38691(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1516) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38692(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 719) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38693(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9526 / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38694(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1873) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38695(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9840) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38696(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7619) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38697(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2970) / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38698(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 277) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38699(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6516) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38700(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8215) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38701(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4174 / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38702(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6601 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38703(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6808) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38704(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5563) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38705(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6274) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38706(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6269) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38707(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9500) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38708(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6463) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38709(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6886) / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38710(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1521) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38711(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4704 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38712(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3219 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38713(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3370) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38714(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9381) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38715(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5412) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38716(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8951) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38717(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 382) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38718(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5465) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38719(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4584) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38720(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7435 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38721(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4050) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38722(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2637) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38723(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3836 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38724(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9663) / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38725(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8374) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38726(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5089) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38727(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7280) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38728(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6595) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38729(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5914) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38730(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2949) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38731(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7268) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38732(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2359) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38733(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8238) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38734(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6745) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38735(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9496) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38736(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4235) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38737(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1282) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38738(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 781) / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38739(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6796) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38740(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2735) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38741(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6374) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38742(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2177 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38743(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5424 / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38744(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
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
function calculateBatch38745(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5722) / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38746(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6085) / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38747(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6004) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38748(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9687) / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38749(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6510) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38750(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7529) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38751(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2808) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38752(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4411) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38753(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5746) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38754(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8061 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38755(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 140) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38756(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4607) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38757(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8550) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38758(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3473) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38759(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7232) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38760(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7171) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38761(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5674) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38762(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 117) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38763(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4580) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38764(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7335 / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38765(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3326) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38766(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2681 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38767(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7336) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38768(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4971) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38769(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 706) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38770(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1357) / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38771(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5036) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38772(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7183) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38773(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8710) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38774(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7905) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38775(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6368) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38776(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 947 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38777(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3754 / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38778(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6229) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38779(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6804) / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38780(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5207) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38781(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7038) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38782(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4953 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38783(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7368) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38784(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7947) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38785(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7666) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38786(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2333) / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38787(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4940 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38788(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8031 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38789(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9558 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38790(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 865) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38791(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8464) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38792(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 211 / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38793(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2026) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38794(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6389) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38795(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1844) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38796(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1031) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38797(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8158 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38798(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6729 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38799(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6952) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38800(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 379) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38801(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9938) / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38802(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4845) / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38803(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 924) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38804(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3071) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38805(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5446) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38806(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 545) / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38807(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 224) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38808(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 451 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38809(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6682) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38810(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1573) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38811(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 628) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38812(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6007) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38813(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3742 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38814(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6361 / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38815(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9816 / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38816(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2411) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38817(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1874) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38818(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1277) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38819(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8076) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38820(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 335 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38821(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7830) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38822(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 753) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38823(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5824) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38824(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9027) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38825(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5386 / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38826(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3509) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38827(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7652) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38828(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2903) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38829(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1214 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38830(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8281) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38831(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1176 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38832(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3755 / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38833(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5954) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38834(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4285) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38835(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1900) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38836(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6175 / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38837(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3430 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38838(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8065) / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38839(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9536) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38840(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3267 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38841(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1658 / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38842(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8309) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38843(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2788 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38844(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8743) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38845(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5454) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38846(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2857 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38847(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1432) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38848(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3675) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38849(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6610 / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38850(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9613 / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38851(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 940) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38852(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9023) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38853(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2390) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38854(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4641) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38855(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6720) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38856(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 451) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38857(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8698) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38858(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9285) / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38859(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 388) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38860(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1271) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38861(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8030) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38862(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6505) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38863(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 680) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38864(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6379) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38865(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7314) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38866(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5133) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38867(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9660) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38868(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7487) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38869(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5622) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38870(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1857) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38871(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5632) / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38872(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9683) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38873(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3770) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38874(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4101 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38875(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1092) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38876(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7047) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38877(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3470) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38878(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8025) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38879(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5112) / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38880(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 187) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38881(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7106 / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38882(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6365 / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38883(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3772 / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38884(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9519) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38885(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8374) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38886(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7457) / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38887(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1936) / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38888(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9171) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38889(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2842) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38890(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9477) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38891(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 932) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38892(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3319) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38893(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6606) / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38894(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7641) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38895(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6936) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38896(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5627 / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38897(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4162) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38898(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3629) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38899(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6636) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38900(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 511) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38901(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5686 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38902(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2145) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38903(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5104) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38904(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4323) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38905(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6042) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38906(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3749) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38907(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3140) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38908(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8007) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38909(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3438) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38910(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2521) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38911(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5368) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38912(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9195 / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38913(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9362) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38914(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4861) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38915(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2956) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38916(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9759) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38917(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9734 / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38918(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 257) / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38919(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 224) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38920(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4211) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38921(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8522 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38922(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6981) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38923(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9956) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38924(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9687) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38925(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9294 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38926(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3113) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38927(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3848) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38928(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6859) / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38929(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5522) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38930(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1133) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38931(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4108) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38932(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3967) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38933(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3398) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38934(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9873 / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38935(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9808) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38936(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1555) / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38937(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8618) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38938(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5413) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38939(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1732) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38940(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4871) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38941(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 766) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38942(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9481 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38943(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6440) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38944(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3227) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38945(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9074 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38946(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4621) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38947(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1020 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38948(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5599) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38949(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5718) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38950(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8337) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38951(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8304) / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38952(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3523) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38953(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2490 / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38954(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6165) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38955(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6036) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38956(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7991) / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38957(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5502) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38958(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4121) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38959(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9640) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38960(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1531 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38961(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2002) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38962(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2493) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38963(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9500 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38964(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9087) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38965(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1942) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38966(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9409) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38967(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 384) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38968(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2787 / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38969(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4986 / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38970(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2501) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38971(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2164) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38972(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7863) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38973(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 622) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38974(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9113) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38975(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4184) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38976(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 907) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38977(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 818) / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38978(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4877) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38979(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6636) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38980(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7295) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38981(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4390) / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38982(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6897) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38983(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6272) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38984(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2915) / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38985(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5914 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38986(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1237) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38987(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7540) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38988(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9303) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38989(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7102) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38990(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8937) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38991(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6856) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38992(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6379) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38993(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5794) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38994(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2269) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38995(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1788) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38996(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9615) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38997(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5206) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38998(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9361) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch38999(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2736) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39000(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1059) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39001(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3866) / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39002(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9077) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39003(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6820 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39004(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 663 / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39005(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2526) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39006(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6809 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39007(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1480) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39008(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8843) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39009(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5346 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39010(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9165) / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39011(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7324) / 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39012(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1135) / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39013(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1814) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39014(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8081) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39015(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4896 / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39016(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7123) / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39017(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3306) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39018(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1653) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39019(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7220) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39020(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3559) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39021(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5726) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39022(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8313) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39023(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6952 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39024(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6939) / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39025(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7970) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39026(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5805) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39027(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3388) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39028(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9919) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39029(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 486 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39030(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6353) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39031(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8032) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39032(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9155) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39033(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9210) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39034(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4453) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39035(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5988) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39036(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8519) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39037(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5758) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39038(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5033) / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39039(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 120) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39040(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7035 / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39041(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 402) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39042(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1805 / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39043(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4044) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39044(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5103 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39045(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5574) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39046(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2049 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39047(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4800) / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39048(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7923) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39049(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7114) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39050(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5637) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39051(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1140) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39052(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7671) / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39053(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1950) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39054(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2777) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39055(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1112) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39056(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1323 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39057(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8482) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39058(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8973) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39059(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2860) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39060(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8767) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39061(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1190) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39062(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3137) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39063(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6224 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39064(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4195) / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39065(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4794) / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39066(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3189) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39067(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9748) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39068(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 135 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39069(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2062 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39070(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3321) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39071(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4328 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39072(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6171) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39073(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9906) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39074(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4941) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39075(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2012 / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39076(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3215) / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39077(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8550) / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39078(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3201) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39079(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8096) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39080(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4131) / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39081(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4202) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39082(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3141) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39083(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2452 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39084(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6599) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39085(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6926) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39086(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2633) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39087(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7544 / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39088(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3739) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39089(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6978) / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39090(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3021) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39091(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4908) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39092(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8255 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39093(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4134 / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39094(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5889 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39095(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4416) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39096(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5747) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39097(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7738) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39098(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3205 / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39099(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5268) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39100(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1191) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39101(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2126) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39102(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9097 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39103(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4536) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39104(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7627 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39105(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2066 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39106(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1501) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39107(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7180) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39108(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3887 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39109(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2438) / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39110(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8545) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39111(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2160) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39112(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4307) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39113(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 186) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39114(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8293) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39115(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4100 / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39116(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6871 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39117(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8046) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39118(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7961) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39119(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3368) / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39120(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1787) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39121(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1170 / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39122(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1613) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39123(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5788) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39124(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4879) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39125(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4134) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39126(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2321 / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39127(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1200) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39128(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9603) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39129(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7690 / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39130(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4965) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39131(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 324) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39132(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8119) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39133(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7214) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39134(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1449) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39135(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3608) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39136(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6171) / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39137(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3970) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39138(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4125) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39139(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1644 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39140(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3455 / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39141(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6934) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39142(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9329) / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39143(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6928) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39144(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5939 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39145(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5098) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39146(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9653) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39147(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4228) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39148(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1991) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39149(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 574) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39150(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8617) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39151(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2728) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39152(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1051) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39153(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3874) / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39154(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7309) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39155(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7900) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39156(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8463) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39157(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7526 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39158(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 865) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39159(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 432 / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39160(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6707) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39161(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9530) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39162(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2293) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39163(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9780) / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39164(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1623) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39165(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7534 / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39166(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7353) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39167(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3320) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39168(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7259 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39169(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1586) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39170(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4349) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39171(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1756 / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39172(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 767) / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39173(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7846 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39174(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2929) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39175(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3824) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39176(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1667) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39177(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7722 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39178(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1845) / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39179(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 772) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39180(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3511) / 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39181(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4126) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39182(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4233) / 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39183(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4088 / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39184(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7803) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39185(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3266 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39186(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9677) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39187(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4380) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39188(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3231) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39189(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3238) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39190(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 673) / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39191(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1232) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39192(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2339) / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39193(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8778) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39194(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8853 / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39195(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3700) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39196(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3975) / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39197(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5758) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39198(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5449) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39199(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9768) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39200(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7035) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39201(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5170 / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39202(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8013) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39203(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4604) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39204(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9887) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39205(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7094) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39206(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2033 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39207(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4128) / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39208(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5763) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39209(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8554) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39210(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2037) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39211(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9572) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39212(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7255) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39213(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5374) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39214(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9625) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39215(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 232 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39216(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7115 / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39217(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2626) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39218(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7181) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39219(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5324 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39220(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6735) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39221(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4422) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39222(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7841) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39223(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8800 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39224(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3411) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39225(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 778) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39226(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1669) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39227(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6532) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39228(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8199 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39229(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8910) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39230(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2265) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39231(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1480) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39232(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9627) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39233(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6562 / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39234(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2557) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39235(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6124) / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39236(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2799 / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39237(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4598) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39238(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6273 / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39239(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2496) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39240(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9539 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39241(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1434) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39242(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 757) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39243(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 852) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39244(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 615) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39245(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8046 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39246(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3977) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39247(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8264) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39248(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6635) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39249(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3298 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39250(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9885 / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39251(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1564) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39252(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3631) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39253(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2230) / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39254(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1073) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39255(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3600) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39256(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9283) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39257(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8810) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39258(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3013 / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39259(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6036) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39260(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8887) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39261(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6478) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39262(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1401) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39263(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 488) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39264(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 667) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39265(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3778) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39266(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9725) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39267(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8396) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39268(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3183) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39269(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9094) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39270(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 593) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39271(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4256) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39272(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5939 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39273(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 842) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39274(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5669) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39275(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7332) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39276(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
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
function calculateBatch39277(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3742) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39278(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8953) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39279(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9608 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39280(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7403) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39281(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9026) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39282(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4861) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39283(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 76 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39284(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3791) / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39285(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8518) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39286(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3313) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39287(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6768 / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39288(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 947) / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39289(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1386 / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39290(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5813) / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39291(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1652) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39292(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4903) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39293(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5006 / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39294(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8937 / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39295(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1256 / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39296(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5659 / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39297(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6418) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39298(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2861) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39299(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5052) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39300(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 751) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39301(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4614) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39302(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4177) / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39303(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2704 / 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39304(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5763) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39305(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2970) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39306(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5909) / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39307(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2340) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39308(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8439) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39309(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 302 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39310(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3289) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39311(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5416) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39312(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3851) * 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39313(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7026) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39314(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8077) / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39315(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6684) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39316(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5007) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39317(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1254 / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39318(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5521) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39319(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 112) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39320(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4547) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39321(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4954) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39322(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8245) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39323(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 724) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39324(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8567) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39325(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8094) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39326(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2617 / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39327(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7160) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39328(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6203) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39329(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8370) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39330(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6909 / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39331(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7756) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39332(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5023) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39333(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6710) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39334(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1521 / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39335(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1808) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39336(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6035) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39337(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5466) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39338(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7749 / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39339(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 884) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39340(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3895) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39341(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8030) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39342(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3609 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39343(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 344) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39344(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3803 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39345(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6098) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39346(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9805 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39347(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8764 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39348(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4879) / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39349(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7222) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39350(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2897) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39351(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3408) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39352(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9747) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39353(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8490 / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39354(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6437) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39355(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 388) / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39356(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3767) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39357(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9102) / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39358(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3481 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39359(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4008) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39360(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9995) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39361(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5106) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39362(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1117) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39363(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5132) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39364(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8031) / 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39365(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1638) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39366(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1361) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39367(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3504) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39368(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6227) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39369(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 394) * 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39370(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 821) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39371(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5876) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39372(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6359) / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39373(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9694) / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39374(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8201) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39375(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4184) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39376(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3067) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39377(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6626) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39378(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1917) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39379(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1724) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39380(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3519) / 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39381(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5798) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39382(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5953) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39383(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4400) / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39384(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8659 / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39385(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8906) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39386(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1765) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39387(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2980) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39388(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 551) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39389(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1150) / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39390(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1529) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39391(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3816) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39392(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 11) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39393(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5570) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39394(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6333 / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39395(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3836) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39396(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7023) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39397(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6358 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39398(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3153 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39399(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 400) / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39400(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4739) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39401(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 458) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39402(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7301) / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39403(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2724) / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39404(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6727) * 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39405(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2414) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39406(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 537) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39407(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8344) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39408(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8139) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39409(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3282 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39410(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7885) / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39411(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2524) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39412(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1663) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39413(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5174 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39414(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4033 / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39415(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6912) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39416(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5843) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39417(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8346) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39418(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8965) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39419(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 628) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39420(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 535) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39421(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9006) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39422(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1945) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39423(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5624) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39424(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2619) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39425(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5698) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39426(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7709 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39427(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7484) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39428(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4463) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39429(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1238) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39430(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9777) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39431(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 368) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39432(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7827 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39433(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3594) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39434(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2725) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39435(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3924) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39436(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8279) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39437(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 366 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39438(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1161) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39439(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3144 / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39440(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6203 / 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39441(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4210) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39442(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 893) / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39443(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9676) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39444(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7151) / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39445(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9654 / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39446(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5313 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39447(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7328 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39448(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4787 / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39449(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6890) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39450(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8021) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39451(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 72;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5252 / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39452(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4199) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39453(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5310) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39454(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9689) / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39455(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8200) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39456(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4875) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39457(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 306 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39458(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1997) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39459(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7724) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39460(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2623) / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39461(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5462) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39462(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5649) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39463(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 64 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39464(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5267) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39465(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2970) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39466(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7877) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39467(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7172) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39468(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5047) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39469(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 190) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39470(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 393) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39471(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8632) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39472(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5947) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39473(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4546) / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39474(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4909) / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39475(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2428) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39476(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3039 / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39477(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1542 / 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39478(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1393) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39479(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2704) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39480(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6019) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39481(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7146) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39482(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1461 / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39483(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1268) * 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39484(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5479) / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39485(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4350) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39486(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2201) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39487(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3816) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39488(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7227 / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39489(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5794) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39490(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 253) / 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39491(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7756 / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39492(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1695) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39493(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6214) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39494(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 497) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39495(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8704) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39496(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1987) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39497(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6986) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39498(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8789) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39499(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2660) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39500(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2631) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39501(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2878) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39502(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6441) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39503(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1880) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39504(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 523) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39505(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8306 / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39506(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9021) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39507(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6172 / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39508(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 303) * 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39509(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6550) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39510(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1889) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39511(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3472) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39512(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7107 / 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39513(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6954 / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39514(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5173) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39515(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3700 / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39516(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7991) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39517(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7470 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39518(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1289) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39519(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2584) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39520(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8107 / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39521(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 146) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39522(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9725) * 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39523(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6924) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39524(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4383) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39525(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6790) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39526(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 993) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39527(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3472) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39528(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9955) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39529(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1978) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39530(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2149) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39531(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3076) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39532(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5495) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39533(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9182 / 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39534(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9177) / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39535(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6168) / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39536(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9995) / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39537(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8386) / 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39538(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5805) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39539(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 556 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39540(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2431 / 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39541(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1910) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39542(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3361) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39543(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8032) / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39544(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2659) / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39545(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4794) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39546(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2997) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39547(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3844) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39548(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3399) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39549(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1182) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39550(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1241) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39551(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 824) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39552(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9339) / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39553(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 226) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39554(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7373) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39555(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 716) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39556(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5903) / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39557(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8486) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39558(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9121) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39559(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 336) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39560(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 67) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39561(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6810 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39562(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9893) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39563(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3604) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39564(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4263) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39565(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6910) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39566(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8249) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39567(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9912 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39568(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7003) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39569(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1970) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39570(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4845) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39571(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3260 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39572(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 15 / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39573(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7446) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39574(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 385) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39575(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 48) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39576(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7027) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39577(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8970) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39578(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4021) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39579(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1716) / 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39580(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7639) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39581(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3646) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39582(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1529) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39583(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9176) * 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39584(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6139) * 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39585(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1778 / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39586(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 39;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1757) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39587(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 764) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39588(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9391) / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39589(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1414) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39590(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5697 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39591(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2416) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39592(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8371) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39593(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 986) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39594(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4613) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39595(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6516) / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39596(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6535) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39597(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9038) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39598(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1193) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39599(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7736 / 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39600(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 283) / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39601(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5122) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39602(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4621) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39603(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8924) / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39604(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6975) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39605(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9094) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39606(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3665 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39607(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9264) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39608(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6195) / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39609(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5722) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39610(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5285) * 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39611(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6308) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39612(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5511) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39613(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5486) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39614(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 54;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3289) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39615(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5304) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39616(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4411 / 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39617(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4834 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39618(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3037) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39619(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2956) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39620(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7791 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39621(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9094 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39622(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 369 / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39623(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8912) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39624(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9843) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39625(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3834 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39626(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6853) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39627(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9284) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39628(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7959) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39629(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4782 / 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39630(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7209) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39631(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1288) / 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39632(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3851) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39633(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2786) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39634(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3325) * 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39635(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 220) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39636(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7039) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39637(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1606) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39638(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7329) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39639(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7984) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39640(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 483) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39641(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1930) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39642(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1781) / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39643(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 79;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4516 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39644(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 679) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39645(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1678) / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39646(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2841) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39647(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1192) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39648(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5339) * 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39649(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1010) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39650(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 269) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39651(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8508) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39652(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9263) / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39653(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5750) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39654(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 11;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 801) / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39655(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2400) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39656(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9203) * 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39657(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8026) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39658(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9701 / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39659(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4580) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39660(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3863) * 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39661(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1230 / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39662(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 70;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 681) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39663(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6536 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39664(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7819) / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39665(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4194) * 7;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39666(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5341) / 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39667(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1372 / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39668(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6447) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39669(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 438 / 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39670(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4337) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39671(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7296) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39672(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5363) / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39673(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4298) / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39674(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6453) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39675(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8436) / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39676(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5671) * 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39677(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9662) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39678(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8985) / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39679(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3144) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39680(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1611) * 80;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39681(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 802) / 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39682(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4925) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39683(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8300) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39684(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4479) / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39685(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1718 / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39686(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3489 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39687(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 720 / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39688(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8211) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39689(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 650) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39690(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9605) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39691(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2164) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39692(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7623) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39693(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 13;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9822) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39694(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8473) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39695(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6472) / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39696(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 17;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5691) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39697(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7458) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39698(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9357) / 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39699(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2748) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39700(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6655 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39701(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6342) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39702(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8369) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39703(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8144 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39704(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 5235) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39705(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4762 / 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39706(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 197) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39707(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4548) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39708(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9175 / 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39709(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6638) / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39710(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2185) / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39711(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4488) * 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39712(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5787) * 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39713(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3586 / 25;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39714(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6557) * 30;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39715(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5836) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39716(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4735) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39717(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2630 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39718(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3761) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39719(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6976 / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39720(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2963) * 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39721(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7546) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39722(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8261) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39723(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6996 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39724(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9591) / 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39725(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4462) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39726(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9113) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39727(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3000) * 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39728(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6251) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39729(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2274) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39730(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5661) / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39731(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 860) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39732(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4335) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39733(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6998 / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39734(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7345) / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39735(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7552) * 11;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39736(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1539 / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39737(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5898 / 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39738(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1861 / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39739(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4532) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39740(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8743) * 78;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39741(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8750) / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39742(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6201) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39743(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4760) * 54;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39744(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7339 / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39745(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 322 / 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39746(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5245) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39747(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6988 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39748(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3023 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39749(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8342 / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39750(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2257) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39751(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 352) / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39752(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2003) / 65;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39753(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8970) / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39754(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2613) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39755(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3828) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39756(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6279) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39757(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7998) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39758(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6313) * 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39759(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 456) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39760(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7083) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39761(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7218) * 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39762(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4253) / 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39763(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 9;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3772 / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39764(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 15;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1375) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39765(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2678) / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39766(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4497 / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39767(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7808) / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39768(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 57;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8163) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39769(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2810) / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39770(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2837) / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39771(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 50;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7972) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39772(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8903) * 50;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39773(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7310) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39774(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1049) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39775(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8632) * 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39776(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 203) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39777(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8962) * 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39778(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6445 / 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39779(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2956) / 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39780(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8367) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39781(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6710) * 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39782(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6561 / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39783(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 704) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39784(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 99 / 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39785(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1226 / 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39786(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2965) * 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39787(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9908) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39788(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3063 / 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39789(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 67;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1150) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39790(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6265 / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39791(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9384 / 77;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39792(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1051) / 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39793(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5154) / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39794(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5917) * 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39795(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7580) / 83;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39796(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6767) * 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39797(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2470) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39798(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9185) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39799(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4576 / 82;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39800(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5219 / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39801(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8538) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39802(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3285) * 28;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39803(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 6132) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39804(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 96;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2231) * 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39805(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6094 / 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39806(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 14;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4633) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39807(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6984) / 92;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39808(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9819) / 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39809(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 83;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8226 / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39810(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 733) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39811(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6492) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39812(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6895) * 27;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39813(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6294 / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39814(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9569) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39815(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7744) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39816(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 60;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4467 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39817(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7738) / 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39818(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2165) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39819(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7684) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39820(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 100;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4183) / 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39821(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8990) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39822(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4937 / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39823(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2760) * 52;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39824(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1707) * 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39825(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5122) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39826(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3853 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39827(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 73;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5340) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39828(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 80;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7423) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39829(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6166) * 94;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39830(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2305) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39831(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1488) * 31;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39832(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 675) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39833(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5946 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39834(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7797) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39835(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8180) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39836(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 7;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8279) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39837(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7822) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39838(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 1929) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39839(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 424) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39840(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9611) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39841(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 6530) / 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39842(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2173) / 29;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39843(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9196) * 4;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39844(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 22;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9951 / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39845(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4470) / 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39846(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5713) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39847(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2672) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39848(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2067) / 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39849(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2570) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39850(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1013) / 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39851(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 31;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9396 / 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39852(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2743) * 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39853(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6350 / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39854(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9961 / 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39855(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2472) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39856(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1403) / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39857(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3154) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39858(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7453) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39859(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 844) * 38;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39860(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 2;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 879) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39861(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4262 / 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39862(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5473) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39863(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 7440) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39864(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8723) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39865(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 43;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3946) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39866(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 9733 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39867(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5780) / 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39868(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 55) * 84;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39869(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7678 / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39870(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 19;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5801) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39871(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3880) / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39872(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 84;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9099) * 17;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39873(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5762 / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39874(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7245) * 59;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39875(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 46;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6108) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39876(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4095) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39877(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9318) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39878(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2849) * 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39879(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 71;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6544) * 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39880(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6083) * 2;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39881(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 48;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2314) / 15;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39882(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3669) * 74;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39883(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4372) / 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39884(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 78;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 711 / 46;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39885(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 2414) / 96;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39886(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2265) * 21;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39887(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4728 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39888(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5067) * 68;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39889(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8754) / 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39890(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 10;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5821) * 70;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39891(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9436) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39892(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6367) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39893(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1478) / 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39894(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6433) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39895(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 112) / 1;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39896(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 65;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8707) / 37;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39897(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8570) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39898(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 49;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2293 / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39899(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3092 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39900(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 92;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2135) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39901(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3310) / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39902(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 59;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5369 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39903(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3896) / 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39904(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 3083) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39905(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 95;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4802) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39906(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5917) * 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39907(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1116) / 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39908(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 42;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 8399) / 63;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39909(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9622) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39910(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2257 / 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39911(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6496) * 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39912(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 51;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 259) / 20;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39913(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 63;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6906) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39914(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 32;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4133) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39915(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 35;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2548) * 60;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39916(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1623) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39917(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8830) * 87;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39918(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 34;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1737) / 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39919(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 5464) * 43;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39920(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 97;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6427 / 23;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39921(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 40;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 5714) * 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39922(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 21;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 6957 / 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39923(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4492 / 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39924(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3743 / 73;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39925(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 77;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2422) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39926(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 3649) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39927(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 18;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9744) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39928(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 30;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8899 / 47;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39929(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3786 / 90;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39930(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 64;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9333) * 95;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39931(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8660 / 53;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39932(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7959) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39933(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 68;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1310) * 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39934(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 345) / 24;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39935(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1336 / 57;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39936(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 2459) * 19;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39937(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 36;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6002) * 35;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39938(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7869) * 32;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39939(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 6;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4252) * 33;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39940(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 90;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7151) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39941(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 2982) * 51;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39942(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 56;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1345) / 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39943(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4928) * 8;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39944(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 1;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 9155) * 61;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39945(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 698) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39946(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 91;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9765) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39947(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 45;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 948) / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39948(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 38;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 2471) * 86;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39949(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 85;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4302) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39950(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 6153) * 16;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39951(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 66;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9528) / 56;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39952(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 86;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7195 / 45;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39953(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 99;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4818) * 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39954(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 5053 / 22;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39955(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 5;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9052) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39956(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 26;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8079) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39957(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 88;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 518) * 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39958(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9825) / 5;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39959(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 20;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4544) * 62;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39960(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7315) * 34;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39961(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1498) * 72;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39962(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8069 / 10;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39963(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 76;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7044) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39964(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9831) * 6;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39965(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 23;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 6142) * 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39966(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 217) * 93;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39967(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 4088) / 66;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39968(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 29;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 3403) / 81;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39969(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 94;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 4114 / 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39970(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 89;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1677 / 40;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39971(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7100) * 13;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39972(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 47;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 7151) * 71;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39973(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 16;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 4998) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39974(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 87;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 3649) * 39;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39975(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 0;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 7616 / 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39976(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 8;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7891) / 79;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39977(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 1386) * 9;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39978(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 74;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 3173 / 36;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39979(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 37;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 1796 / 88;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39980(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 55;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4519) * 85;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39981(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 98;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4590) * 75;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39982(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 27;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 7657) * 55;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39983(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 81;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 8792) * 49;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39984(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 7067) / 44;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39985(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 3;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 2210 / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39986(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 93;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 9421) / 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39987(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 41;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1484) / 41;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39988(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 75;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 4255) * 26;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39989(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 58;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 8006 / 14;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39990(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 5681) / 3;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39991(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 61;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8800) * 97;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39992(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 69;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9011) * 42;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39993(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 4;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8842) * 89;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39994(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 52;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.abs(value) + 149 / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39995(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 82;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1780) / 76;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39996(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 25;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 8919) * 12;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39997(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 24;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 1214) * 64;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39998(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 12;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.max(value, 1545) / 48;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch39999(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 33;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4360) * 91;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch40000(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 62;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 8187) * 67;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 1000) / 1000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch40001(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 53;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = Math.min(value, 9250) * 18;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 100) / 100;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch40002(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 28;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value - 4813) * 69;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10) / 10;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
function calculateBatch40003(input) {
  const values = Array.isArray(input) ? input : [];
  let total = 44;
  let count = 0;
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const adjusted = (value + 9276) * 58;
    total += adjusted;
    count += 1;
    min = Math.min(min, adjusted);
    max = Math.max(max, adjusted);
  }
  const average = count ? total / count : 0;
  const span = count ? max - min : 0;
  const score = Math.round((average + span) * 10000) / 10000;
  const result = { total, count, average, span, score };
  return Object.freeze(result);
}
